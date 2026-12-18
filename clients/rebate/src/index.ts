// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export { Rebate, type ConfigurationRebate } from './rebate';
export * as RebateRestAPI from './rest-api';

export {
    REBATE_REST_API_PROD_URL,
    ConnectorClientError,
    RequiredError,
    UnauthorizedError,
    ForbiddenError,
    TooManyRequestsError,
    RateLimitBanError,
    ServerError,
    NetworkError,
    NotFoundError,
    BadRequestError,
} from '@binance/common';
