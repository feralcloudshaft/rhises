// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export { DualInvestment, type ConfigurationDualInvestment } from './dual-investment';
export * as DualInvestmentRestAPI from './rest-api';

export {
    DUAL_INVESTMENT_REST_API_PROD_URL,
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
