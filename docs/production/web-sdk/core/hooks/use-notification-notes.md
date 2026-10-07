---
title: "useNotificationNotes"
description: "Lists notes for a notification target kind and target ID."
---

# useNotificationNotes

Lists notes for a notification target kind and target ID.

## When to use it

The request remains disabled until an ID is supplied; note-change events reload the active target.

## Setup

Call it from a client-side React component below `OvokProvider` so it uses the client configured at that provider boundary.

## Hook arguments

| Argument | Type | Details |
| --- | --- | --- |
| `kind` | `NotificationTargetKind` | Target kind identifying which notes to list. |
| `id` (optional) | `string` | Target ID; undefined disables the request. |

## TypeScript signature

```ts
(kind: NotificationTargetKind, id?: string): OvokRequestState<NotificationNotes>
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
import { useNotificationNotes } from '@ovok/core';

export function NotificationNotesExample({ kind, id }: { kind: Parameters<typeof useNotificationNotes>[0]; id?: Parameters<typeof useNotificationNotes>[1] }) {
  const { data, loading, error, reload } = useNotificationNotes(kind, id);
  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return <section><button onClick={reload}>Reload</button><pre>{JSON.stringify(data, null, 2)}</pre></section>;
}
```

## Related

- [Generated API reference](../reference/symbols/hooks/use-notification-notes.mdx) for overloads and exact input and response types.
- [React applications](../react-applications.md) for provider setup and application patterns.
- [Hook guide index](index.md) for related hooks.
