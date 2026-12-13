import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { createMcpHandler } from "mcp-handler";
import { registerHipstapasTools } from "hipstapas.mcp";

const mcpHandler = createMcpHandler(
    (server) => registerHipstapasTools(server),
    {
        serverInfo: {
            name: "hipstapas-mcp",
            version: "0.2.0",
        },
    },
);

function firstHeader(value) {
    const first = Array.isArray(value) ? value[0] : value;
    return typeof first === "string" ? first.split(",")[0].trim() : undefined;
}

function adaptVercelRequest(req) {
    // Reconstruct the public URL; Vercel may forward requests through a proxy.
    const protocol = firstHeader(req.headers["x-forwarded-proto"]) ?? "http";
    const host =
        firstHeader(req.headers["x-forwarded-host"]) ??
        firstHeader(req.headers.host) ??
        "localhost";

    const url = new URL(req.url ?? "/api/mcp", `${protocol}://${host}`);
    const method = req.method ?? "GET";
    const headers = new Headers();

    // Copy request headers, excluding Host, which is derived from the URL.
    for (const [name, value] of Object.entries(req.headers)) {
        if (value !== undefined && name !== "host") {
            headers.set(name, Array.isArray(value) ? value.join(", ") : String(value));
        }
    }

    // The body may be re-serialized from req.body, so don't forward stale framing headers.
    headers.delete("content-length");
    headers.delete("transfer-encoding");
    headers.delete("connection");

    // GET and HEAD requests must not have a body.
    let body;
    if (method !== "GET" && method !== "HEAD" && req.body !== undefined) {
        body =
            typeof req.body === "string" || Buffer.isBuffer(req.body)
                ? req.body
                : JSON.stringify(req.body);
    }

    // Convert Vercel's Node-style request into the Web Request the MCP handler expects.
    return new Request(url, {
        method,
        headers,
        ...(body !== undefined ? { body } : {}),
    });
}

async function sendWebResponse(webResponse, res) {
    // Preserve the MCP handler's HTTP status and response headers.
    res.statusCode = webResponse.status;

    const hopByHopHeaders = new Set([
        "connection",
        "keep-alive",
        "proxy-authenticate",
        "proxy-authorization",
        "te",
        "trailer",
        "transfer-encoding",
        "upgrade",
    ]);

    // Forward end-to-end headers; the Node/Vercel response manages connection framing.
    webResponse.headers.forEach((value, name) => {
        if (!hopByHopHeaders.has(name.toLowerCase())) {
            res.setHeader(name, value);
        }
    });

    // Empty MCP responses need no body stream.
    if (!webResponse.body) {
        res.end();
        return;
    }

    // Stream the body to Vercel instead of buffering it all in memory.
    await pipeline(Readable.fromWeb(webResponse.body), res);
}

export default async function handler(req, res) {
    try {
        const webRequest = adaptVercelRequest(req);
        const webResponse = await mcpHandler(webRequest);
        await sendWebResponse(webResponse, res);
    } catch (error) {
        console.error("MCP request failed:", error);

        if (res.headersSent) {
            res.destroy(error instanceof Error ? error : undefined);
            return;
        }

        res.statusCode = 500;
        res.setHeader("content-type", "application/json");
        res.end(JSON.stringify({ error: "Internal server error" }));
    }
}
