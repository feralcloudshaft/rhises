// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export { StockOptions, type ConfigurationStockOptions } from './stock-options';
export * as StockOptionsRestAPI from './rest-api';

export * as StockOptionsWebsocketStreams from './websocket-streams';

export {
    STOCK_OPTIONS_REST_API_PROD_URL,
    STOCK_OPTIONS_WS_STREAMS_PROD_URL,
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
