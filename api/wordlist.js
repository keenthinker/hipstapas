import { wordlist } from 'hipstapas.core';
import { firstItemIfArrayHasLengthOne, executeIfConditionIsMet } from '../modules/utils.js';
import { logEndpointCall } from '../modules/logger.js';

export default async function (req, res) {
    let resultsCount = 1;
    // generate 6 words by (EFF) default
    let words = 6;

    if (req.query !== undefined && JSON.stringify(req.query) !== '{}') {
        executeIfConditionIsMet(req.query.words, () => words = Number(req.query.words));
        executeIfConditionIsMet(req.query.resultsCount, () => resultsCount = Number(req.query.resultsCount));
    }

    const options = {
        words: words,
        resultsCount: resultsCount
    };
    const r = wordlist(options);
    const httpCode = r.success ? 200 /* OK */ : 400 /* Error */;
    const message = r.success ? firstItemIfArrayHasLengthOne(r.result) : r.error;
    try {
        await logEndpointCall('wordlist', httpCode);
    } catch (error) {
        console.log(error);  
    }
    res.status(httpCode).send(message);
}