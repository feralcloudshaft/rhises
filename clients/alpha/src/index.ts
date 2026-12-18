// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export { Alpha, type ConfigurationAlpha } from './alpha';
export * as AlphaRestAPI from './rest-api';

export * as AlphaWebsocketStreams from './websocket-streams';

export {
    ALPHA_REST_API_PROD_URL,
    ALPHA_WS_STREAMS_PROD_URL,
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
