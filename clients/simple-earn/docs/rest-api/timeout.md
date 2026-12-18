# Timeout

```typescript
import { SimpleEarn, SimpleEarnRestAPI } from '@binance/simple-earn';

const configurationRestAPI = {
    apiKey: 'your-api-key',
    apiSecret: 'your-api-secret',
    timeout: 5000,
};
const client = new SimpleEarn({ configurationRestAPI });

client.restAPI.getSimpleEarnFlexibleProductList().catch((error) => console.error(error));
```


---

[📡 free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)
