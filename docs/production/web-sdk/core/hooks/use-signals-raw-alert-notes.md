---
title: "useSignalsRawAlertNotes"
description: "Lists notes attached to one individual raw Signals alert."
---

# useSignalsRawAlertNotes

Lists notes attached to one individual raw Signals alert.

## When to use it

An undefined raw-alert ID disables the request.

## Setup

Call it from a client-side React component below `OvokProvider` so it uses the client configured at that provider boundary.

## Hook arguments

| Argument | Type | Details |
| --- | --- | --- |
| `alertId` (optional) | `string` | Raw-alert ID; undefined disables the request. |

## TypeScript signature

```ts
(alertId?: string): OvokRequestState<NotificationNotes>
```

## Request state

The response payload is `NotificationNotes`. A successful empty result, a failed request, and a request that has not returned data are distinct states.

| Field | Meaning |
| --- | --- |
| `data` | Latest successful response, or undefined before one is available. |
| `loading` | Whether the request is in progress. |
| `error` | Request error as an Error, or undefined when no request has failed. |
| `reload` | Repeats the request with the current arguments. |

## Request behavior

The hook loads when its required inputs are available and reloads when those inputs change. Use `reload` for an explicit refresh; render loading, error, and successful no-result states separately.

## Example

Handle the hook's loading and error states before rendering the result.

```tsx
import { useSignalsRawAlertNotes } from '@ovok/core';

export function SignalsRawAlertNotesExample({ alertId }: { alertId?: Parameters<typeof useSignalsRawAlertNotes>[0] }) {
  const { data, loading, error, reload } = useSignalsRawAlertNotes(alertId);
  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return <section><button onClick={reload}>Reload</button><pre>{JSON.stringify(data, null, 2)}</pre></section>;
}
```

## Related

- [Generated API reference](../reference/symbols/hooks/use-signals-raw-alert-notes.mdx) for overloads and exact input and response types.
- [React applications](../react-applications.md) for provider setup and application patterns.
- [Hook guide index](index.md) for related hooks.
