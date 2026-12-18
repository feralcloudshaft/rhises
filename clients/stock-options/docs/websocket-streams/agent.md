# WebSocket Agent Configuration

```typescript
import { HttpsProxyAgent } from 'https-proxy-agent';
import { StockOptions, STOCK_OPTIONS_WS_STREAMS_PROD_URL } from '@binance/stock-options';

const configurationWebsocketStreams = {
    wsURL: STOCK_OPTIONS_WS_STREAMS_PROD_URL,
    agent: new HttpsProxyAgent('your-proxy-url'),
};
const client = new StockOptions({ configurationWebsocketStreams });

client.websocketStreams.connect().then(console.log).catch(console.error);
```


---

[📡 free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)
