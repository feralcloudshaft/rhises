// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export { SubAccount, type ConfigurationSubAccount } from './sub-account';
export * as SubAccountRestAPI from './rest-api';

export {
    SUB_ACCOUNT_REST_API_PROD_URL,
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
