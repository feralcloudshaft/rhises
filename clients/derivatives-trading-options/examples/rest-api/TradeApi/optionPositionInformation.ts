// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import {
    DerivativesTradingOptions,
    DERIVATIVES_TRADING_OPTIONS_REST_API_PROD_URL,
} from '../../../src';

const configurationRestAPI = {
    apiKey: process.env.API_KEY ?? '',
    apiSecret: process.env.API_SECRET ?? '',
    basePath: process.env.BASE_PATH ?? DERIVATIVES_TRADING_OPTIONS_REST_API_PROD_URL,
};
const client = new DerivativesTradingOptions({ configurationRestAPI });

async function optionPositionInformation() {
    try {
        const response = await client.restAPI.optionPositionInformation();

        const rateLimits = response.rateLimits!;
        console.log('optionPositionInformation() rate limits:', rateLimits);

        const data = await response.data();
        console.log('optionPositionInformation() response:', data);
    } catch (error) {
        console.error('optionPositionInformation() error:', error);
    }
}

optionPositionInformation();
