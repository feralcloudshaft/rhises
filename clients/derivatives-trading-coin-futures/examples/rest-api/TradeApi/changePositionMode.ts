// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import {
    DerivativesTradingCoinFutures,
    DERIVATIVES_TRADING_COIN_FUTURES_REST_API_PROD_URL,
} from '../../../src';

const configurationRestAPI = {
    apiKey: process.env.API_KEY ?? '',
    apiSecret: process.env.API_SECRET ?? '',
    basePath: process.env.BASE_PATH ?? DERIVATIVES_TRADING_COIN_FUTURES_REST_API_PROD_URL,
};
const client = new DerivativesTradingCoinFutures({ configurationRestAPI });

async function changePositionMode() {
    try {
        const response = await client.restAPI.changePositionMode({
            dualSidePosition: 'true',
        });

        const rateLimits = response.rateLimits!;
        console.log('changePositionMode() rate limits:', rateLimits);

        const data = await response.data();
        console.log('changePositionMode() response:', data);
    } catch (error) {
        console.error('changePositionMode() error:', error);
    }
}

changePositionMode();
