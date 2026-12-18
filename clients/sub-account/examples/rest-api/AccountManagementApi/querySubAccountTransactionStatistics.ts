// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { SubAccount, SUB_ACCOUNT_REST_API_PROD_URL } from '../../../src';

const configurationRestAPI = {
    apiKey: process.env.API_KEY ?? '',
    apiSecret: process.env.API_SECRET ?? '',
    basePath: process.env.BASE_PATH ?? SUB_ACCOUNT_REST_API_PROD_URL,
};
const client = new SubAccount({ configurationRestAPI });

async function querySubAccountTransactionStatistics() {
    try {
        const response = await client.restAPI.querySubAccountTransactionStatistics();

        const rateLimits = response.rateLimits!;
        console.log('querySubAccountTransactionStatistics() rate limits:', rateLimits);

        const data = await response.data();
        console.log('querySubAccountTransactionStatistics() response:', data);
    } catch (error) {
        console.error('querySubAccountTransactionStatistics() error:', error);
    }
}

querySubAccountTransactionStatistics();
