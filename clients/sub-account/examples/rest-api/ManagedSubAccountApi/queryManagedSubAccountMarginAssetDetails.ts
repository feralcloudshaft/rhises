// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { SubAccount, SUB_ACCOUNT_REST_API_PROD_URL } from '../../../src';

const configurationRestAPI = {
    apiKey: process.env.API_KEY ?? '',
    apiSecret: process.env.API_SECRET ?? '',
    basePath: process.env.BASE_PATH ?? SUB_ACCOUNT_REST_API_PROD_URL,
};
const client = new SubAccount({ configurationRestAPI });

async function queryManagedSubAccountMarginAssetDetails() {
    try {
        const response = await client.restAPI.queryManagedSubAccountMarginAssetDetails({
            email: 'abc@test.com',
        });

        const rateLimits = response.rateLimits!;
        console.log('queryManagedSubAccountMarginAssetDetails() rate limits:', rateLimits);

        const data = await response.data();
        console.log('queryManagedSubAccountMarginAssetDetails() response:', data);
    } catch (error) {
        console.error('queryManagedSubAccountMarginAssetDetails() error:', error);
    }
}

queryManagedSubAccountMarginAssetDetails();
