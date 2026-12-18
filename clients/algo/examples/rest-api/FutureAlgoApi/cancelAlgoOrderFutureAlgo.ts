// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Algo, ALGO_REST_API_PROD_URL } from '../../../src';

const configurationRestAPI = {
    apiKey: process.env.API_KEY ?? '',
    apiSecret: process.env.API_SECRET ?? '',
    basePath: process.env.BASE_PATH ?? ALGO_REST_API_PROD_URL,
};
const client = new Algo({ configurationRestAPI });

async function cancelAlgoOrderFutureAlgo() {
    try {
        const response = await client.restAPI.cancelAlgoOrderFutureAlgo();

        const rateLimits = response.rateLimits!;
        console.log('cancelAlgoOrderFutureAlgo() rate limits:', rateLimits);

        const data = await response.data();
        console.log('cancelAlgoOrderFutureAlgo() response:', data);
    } catch (error) {
        console.error('cancelAlgoOrderFutureAlgo() error:', error);
    }
}

cancelAlgoOrderFutureAlgo();
