<h1><a href="https://hipstapas.dev">hipstapas.dev</a></h1>

![GitHub release (latest SemVer)](https://img.shields.io/github/v/release/keenthinker/hipstapas?sort=semver)
![GitHub package.json version](https://img.shields.io/github/package-json/v/keenthinker/hipstapas)
![Github License](https://img.shields.io/badge/license-MIT-blue)

<h2><span style="border-bottom: 0.1em solid #ff0000;">********</span> as a service 👌</h2>

Create secure and unique strings with ease!
<br/><br/>

<h2>What is <span class="redunderline">hipstapas<span style="color: #ff0000;">.</span>dev</span>?</h2>
<p>👉Hipster Password <span style="color: #ff0000;">S</span>oftware <span style="color: #ff0000;">a</span>s <span style="color: #ff0000;">a</span> <span style="color: #ff0000;">S</span>ervice</p>
<p>💡Transparent, open source, highly configurable REST API for generating random phrases with tons of different options and a default one. Description of the API definition: <a href="https://hipstapas.dev/apidefinition.yaml">apidefinition.yaml</a>.</p>
<p>❓Secure phrases generation is always needed. There are a lot of autonomous applications and services running in the background that need to have rotating passwords.</p>
<p>👩‍💻Using a standard REST API the process of creating passwords can be automated whenever needed. Mobile, web and desktop applications can utilise the API to support the users for such repetative tasks that need to produce unique and strong output.</p>
<p>💻Use the service straight from the terminal with the help of the companion app <a href="https://github.com/keenthinker/hipstapas.cli" target="_blank" rel="noopener">hipstapas CLI</a>.</p>
<p>📦Use the service functionality <b>offline</b> with the help of the npm package <a href="https://www.npmjs.com/package/hipstapas.core" target="_blank" rel="noopener">hipstapas.core</a>.</p>
<p>Use hipstapas from VS Code, Claude, or another <a href="#use-hipstapas-with-mcp">MCP client</a>, with a hosted or local server.</p>
<p>🌍A description of the different options can be found  on the <a href="https://hipstapas.dev/docs">documentation</a> page.
<img class="img-fluid" src="https://hipstapas.dev/images/hipstapas-infographic-v3.jpg" />
</p>
<br/><br/>

## Use hipstapas with MCP

Use the Model Context Protocol (MCP) to generate passwords, EFF passphrases, UUIDs, and random numbers from your editor or AI assistant.

### Hosted MCP server

Connect your client to `https://hipstapas.dev/api/mcp` using Streamable HTTP. Nothing needs to be installed locally.

**VS Code:** Add this to your workspace's `.vscode/mcp.json` (merge the entry into `servers` if it already exists):

```json
{
	"servers": {
		"hipstapas": {
			"type": "http",
			"url": "https://hipstapas.dev/api/mcp"
		}
	}
}
```

**Claude Code:** Run this from your project directory:

```bash
claude mcp add --transport http hipstapas https://hipstapas.dev/api/mcp
```

**Claude (web or desktop):** Add the same URL as a [custom connector](https://claude.com/docs/connectors/custom/add-unlisted) if your account supports custom connectors. For other clients, use the URL wherever they accept a remote MCP server over Streamable HTTP.

### Local MCP server

Use the [hipstapas.mcp npm package](https://www.npmjs.com/package/hipstapas.mcp) to generate values on your machine without calling the hosted API. You'll need Node.js 22 or later, npm, and a client that supports `stdio` servers. Configure the client to launch:

```bash
npx --yes --package=hipstapas.mcp hipstapas-mcp
```

The [local setup guide](https://www.npmjs.com/package/hipstapas.mcp#quick-start) has configuration examples for VS Code, Claude Desktop, and Cursor.

Once connected, try asking: "Use hipstapas to generate three UUIDs." Even with local generation, MCP results can enter your client's chat history or model context. For credentials that should stay out of chat, use [hipstapas.core](https://www.npmjs.com/package/hipstapas.core) directly.

<h2>Why <span style="border-bottom: 0.1em solid #ff0000;">trust</span> an online service?</h2>
<p>Because hipstapas<span style="color: #ff0000;">.</span>dev is:</p>
<p>
<ul>
<li><span style="color: #ff0000;">T</span>ransparent <span class="d-none d-xs-none d-md-inline d-lg-inline d-xl-inline">(<a href="https://github.com/keenthinker/hipstapas" target="_blank" rel="noopener">open source</a>)</span></li>
<li><span style="color: #ff0000;">R</span>eliable <span class="d-none d-xs-none d-md-inline d-lg-inline d-xl-inline">(<a href="https://vercel.com" target="_blank" rel="noopener">hosted in the cloud</a>)</span></li>
<li><span style="color: #ff0000;">U</span>ser-friendly <span class="d-none d-xs-none d-md-inline d-lg-inline d-xl-inline">(0 <a href="https://hipstapas.dev/docs" target="_blank" rel="noopener">configuration</a> and it just <a href="https://hipstapas.dev/api" target="_blank" rel="noopener">works</a>)</span></li>
<li><span style="color: #ff0000;">S</span>ecure <span class="d-none d-xs-none d-md-inline d-lg-inline d-xl-inline">(<a href="https://github.com/keenthinker/hipstapas" target="_blank" rel="noopener">no analytics, no cookies</a>)</span></li>
<li><span style="color: #ff0000;">T</span>rustworthy <span class="d-none d-xs-none d-md-inline d-lg-inline d-xl-inline">(<a href="https://github.com/keenthinker/hipstapas" target="_blank" rel="noopener">certified by the crowd</a>)</span></li>
</ul>
</p>
