---
title: "useSignalsAlerts"
description: "Loads a cursor-paginated feed of Signals episodes or raw alerts."
---

# useSignalsAlerts

Loads a cursor-paginated feed of Signals episodes or raw alerts.

## When to use it

Episodes are the default. loadMore appends a page, hasMore signals another cursor, and note-change events refresh the feed.

## Setup

Call it from a client-side React component below `OvokProvider` so it uses the client configured at that provider boundary.

## Hook arguments

| Argument | Type | Details |
| --- | --- | --- |
| query | optional for episodes | Typed filters; set episodes to false for raw alerts. See both overloads in the API reference. |

The grain defaults to episodes. Set `episodes: false` when the workflow targets an individual raw alert.

## TypeScript signature

```ts
(query: SignalsRawAlertsHookQuery): SignalsAlertsHookState<SignalsRawAlert>
(query?: SignalsAlertsHookQuery): SignalsAlertsHookState<SignalsAlert>
```

## Feed state

| Field | Meaning |
| --- | --- |
| `items` | Alerts loaded so far, in page order. |
| `loading` | Whether the first page or a later page is loading. |
| `error` | The latest request error, if one occurred. |
| `hasMore` | Whether a next cursor is available. |
| `loadMore` | Loads and appends the next cursor page. |
| `reload` | Replaces the feed with a fresh first page. |

## Request behavior

The hook loads when its required inputs are available and reloads when those inputs change. Use `reload` for an explicit refresh; render loading, error, and successful no-result states separately.

## Example

Handle the hook's loading and error states before rendering the result.

```tsx
import { useSignalsAlerts } from '@ovok/core';

export function SignalsFeed() {
  const { items, loading, error, hasMore, loadMore, reload } = useSignalsAlerts();
  if (loading && items.length === 0) return <p>Loading alerts…</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return <section>
    <button onClick={reload}>Refresh</button>
    <ul>{items.map(item => <li key={item.id}>{item.id}</li>)}</ul>
    {hasMore && <button disabled={loading} onClick={() => void loadMore()}>Load more</button>}
  </section>;
}
```

Set `episodes: false` to list raw alerts. The returned items then have the `SignalsRawAlert` type:

```tsx
import { useSignalsAlerts } from '@ovok/core';

export function RawSignalsFeed() {
  const { items, loading, error, hasMore, loadMore } = useSignalsAlerts({ episodes: false });
  if (loading && items.length === 0) return <p>Loading raw alerts…</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return <section>
    <ul>{items.map(alert => <li key={alert.id}>{alert.id}</li>)}</ul>
    {hasMore && <button disabled={loading} onClick={() => void loadMore()}>Load more raw alerts</button>}
  </section>;
}
```

## Related

- [Generated API reference](../reference/symbols/hooks/use-signals-alerts.mdx) for overloads and exact input and response types.
- [React applications](../react-applications.md) for provider setup and application patterns.
- [Hook guide index](index.md) for related hooks.
