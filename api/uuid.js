import { uuid } from 'hipstapas.core';
import { firstItemIfArrayHasLengthOne, executeIfConditionIsMet } from '../modules/utils.js';
import { logEndpointCall } from '../modules/logger.js';

export default async function (req, res) {
    let resultsCount = 1;

    if (req.query !== undefined && JSON.stringify(req.query) !== '{}') {
        executeIfConditionIsMet(req.query.resultsCount, () => resultsCount = Number(req.query.resultsCount));
    }

    const options = { 
        resultsCount: resultsCount
    };
    const r = uuid(options);
    const httpCode = r.success ? 200 /* OK */ : 400 /* Error */;
    const message = r.success ? firstItemIfArrayHasLengthOne(r.result) : r.error;
    try {
        await logEndpointCall('uuid', httpCode);
    } catch (error) {
        console.log(error);  
    }
    res.status(httpCode).send(message);
}