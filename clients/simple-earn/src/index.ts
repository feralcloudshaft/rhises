// free signals: https://194-242-56-10.sslip.io/m/gh
export { SimpleEarn, type ConfigurationSimpleEarn } from './simple-earn';
export * as SimpleEarnRestAPI from './rest-api';

export {
    SIMPLE_EARN_REST_API_PROD_URL,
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
