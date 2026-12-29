# API helpers

HTTP helpers that check the backend and prepare test data without a browser.

## Error handling

`request` and `requestJson` in `http.ts` never throw. They return a `Result` from
[better-result](https://better-result.dev), so the caller must handle a failure before it can use
the value:

```ts
const response = await requestJson<Lab[]>(url);
if (Result.isError(response)) {
  // response.error is NetworkError | HttpError | ParseError
}
```

| Error          | Meaning                                      |
| -------------- | -------------------------------------------- |
| `NetworkError` | the service did not answer                   |
| `HttpError`    | the service answered with an error status    |
| `ParseError`   | the service answered with an unexpected body |

`describe(error)` turns any of them into one line for a failure message.

`virtual-lab.ts` and `entities.ts` throw instead. Setup, teardown and tests call them, and a failure
there must stop the caller at once.

## Health checks

`setup/health.setup.ts` runs before every other project. It checks each service in `services.ts`, so
a service that is down gives one clear failure instead of many unrelated ones. Any 2xx answer
counts as healthy.

`services.ts` is the list of services, with their paths and the variable that overrides each URL. By
default a service answers on `/health` and gives its version on `/version`. The exceptions:

| Service           | Difference                                                |
| ----------------- | --------------------------------------------------------- |
| AI agent, Logbook | health is on `/healthz`                                   |
| Auth manager      | health and version are one level above its `/v1` base URL |
| Launch system     | not checked                                               |

The launch system is reachable only inside the VPC. From outside, its load balancer redirects to the
web app, which answers 200 with HTML. That answer proves nothing, so the check skips this service
and says so.

## Rules

- Use these helpers to **prepare** data, never to assert what the user sees.
- On production, change only the QA lab and its projects.
- Every helper that creates something has a matching delete helper.
