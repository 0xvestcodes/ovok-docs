---
title: "useRecentOutOfBed"
description: "Loads a recent out-of-bed summary, optionally bounded by count."
---

# useRecentOutOfBed

Loads a recent out-of-bed summary, optionally bounded by count.

## When to use it

This summary is distinct from the full out-of-bed notification feed.

## Setup

Call it from a client-side React component below `OvokProvider` so it uses the client configured at that provider boundary.

## Hook arguments

| Argument | Type | Details |
| --- | --- | --- |
| `count` (optional) | `number` | Optional result limit; omission uses service defaults. |

## TypeScript signature

```ts
(count?: number): OvokRequestState<SlimRecentOutOfBed>
```

## Request state

The response payload is `SlimRecentOutOfBed`. A successful empty result, a failed request, and a request that has not returned data are distinct states.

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
import { useRecentOutOfBed } from '@ovok/core';

export function RecentOutOfBedExample({ count }: { count?: Parameters<typeof useRecentOutOfBed>[0] }) {
  const { data, loading, error, reload } = useRecentOutOfBed(count);
  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return <section><button onClick={reload}>Reload</button><pre>{JSON.stringify(data, null, 2)}</pre></section>;
}
```

## Related

- [Generated API reference](../reference/symbols/hooks/use-recent-out-of-bed.mdx) for overloads and exact input and response types.
- [React applications](../react-applications.md) for provider setup and application patterns.
- [Hook guide index](index.md) for related hooks.
