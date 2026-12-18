# Connection Mode Configuration

```typescript
import { W3WPrediction, W3W_PREDICTION_WS_STREAMS_PROD_URL } from '@binance/w3w-prediction';

const configurationWebsocketStreams = {
    apiKey: 'your-api-key',
    apiSecret: 'your-api-secret',
    wsURL: W3W_PREDICTION_WS_STREAMS_PROD_URL,
    mode: 'pool', // Use pool mode
    poolSize: 3, // Number of connections in the pool
};
const client = new W3WPrediction({ configurationWebsocketStreams });

client.websocketStreams.connect().then(console.log).catch(console.error);
```


---

[📡 free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)
