// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Stocks, STOCKS_REST_API_PROD_URL } from '../../../src';

const configurationRestAPI = {
    apiKey: process.env.API_KEY ?? '',
    apiSecret: process.env.API_SECRET ?? '',
    basePath: process.env.BASE_PATH ?? STOCKS_REST_API_PROD_URL,
};
const client = new Stocks({ configurationRestAPI });

async function equityOrderHistory() {
    try {
        const response = await client.restAPI.equityOrderHistory({
            startTime: 1735800000000,
            endTime: 1735900000000,
        });

        const rateLimits = response.rateLimits!;
        console.log('equityOrderHistory() rate limits:', rateLimits);

        const data = await response.data();
        console.log('equityOrderHistory() response:', data);
    } catch (error) {
        console.error('equityOrderHistory() error:', error);
    }
}

equityOrderHistory();
