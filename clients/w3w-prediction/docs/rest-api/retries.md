# Retries Configuration

```typescript
import { W3WPrediction, W3WPredictionRestAPI } from '@binance/w3w-prediction';

const configurationRestAPI = {
    apiKey: 'your-api-key',
    apiSecret: 'your-api-secret',
    retries: 5, // Retry up to 5 times
    backoff: 2000, // 2 seconds between retries
};
const client = new W3WPrediction({ configurationRestAPI });

client.restAPI
    .listPredictionCategories()
    .then((res) => res.data())
    .then((data: W3WPredictionRestAPI.ListPredictionCategoriesResponse) => console.log(data))
    .catch((err) => console.error(err));
```


---

[📡 free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)
