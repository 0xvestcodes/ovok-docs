---
title: "useSlimMedicalNotifications"
description: "Loads every page of medical notifications and combines the items."
---

# useSlimMedicalNotifications

Loads every page of medical notifications and combines the items.

## When to use it

The caller cannot supply a cursor; the hook follows nextCursor until complete and errors on repeated cursors.

## Setup

Call it from a client-side React component below `OvokProvider` so it uses the client configured at that provider boundary.

## Hook arguments

| Argument | Type | Details |
| --- | --- | --- |
| `params` (optional) | `Omit<SlimMedicalNotificationsQuery, "cursor">` | Typed query or list options; see the API reference for its complete field contract. |

## TypeScript signature

```ts
(params?: Omit<SlimMedicalNotificationsQuery, "cursor">): OvokRequestState<SlimMedicalNotificationsPage>
```

## Request state

The response payload is `SlimMedicalNotificationsPage`. A successful empty result, a failed request, and a request that has not returned data are distinct states.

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
import { useSlimMedicalNotifications } from '@ovok/core';

export function SlimMedicalNotificationsExample({ params }: { params?: Parameters<typeof useSlimMedicalNotifications>[0] }) {
  const { data, loading, error, reload } = useSlimMedicalNotifications(params);
  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return <section><button onClick={reload}>Reload</button><pre>{JSON.stringify(data, null, 2)}</pre></section>;
}
```

## Related

- [Generated API reference](../reference/symbols/hooks/use-slim-medical-notifications.mdx) for overloads and exact input and response types.
- [React applications](../react-applications.md) for provider setup and application patterns.
- [Hook guide index](index.md) for related hooks.
