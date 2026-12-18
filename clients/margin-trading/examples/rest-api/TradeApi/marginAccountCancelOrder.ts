// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { MarginTrading, MARGIN_TRADING_REST_API_PROD_URL } from '../../../src';

const configurationRestAPI = {
    apiKey: process.env.API_KEY ?? '',
    apiSecret: process.env.API_SECRET ?? '',
    basePath: process.env.BASE_PATH ?? MARGIN_TRADING_REST_API_PROD_URL,
};
const client = new MarginTrading({ configurationRestAPI });

async function marginAccountCancelOrder() {
    try {
        const response = await client.restAPI.marginAccountCancelOrder({
            symbol: 'LTCBTC',
        });

        const rateLimits = response.rateLimits!;
        console.log('marginAccountCancelOrder() rate limits:', rateLimits);

        const data = await response.data();
        console.log('marginAccountCancelOrder() response:', data);
    } catch (error) {
        console.error('marginAccountCancelOrder() error:', error);
    }
}

marginAccountCancelOrder();
