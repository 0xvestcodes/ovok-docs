---
title: "useSignalsAlert"
description: "Loads one Signals episode or one raw alert by ID."
---

# useSignalsAlert

Loads one Signals episode or one raw alert by ID.

## When to use it

The default grain is an episode; episodes false selects a raw alert, and undefined ID disables loading.

## Setup

Call it from a client-side React component below `OvokProvider` so it uses the client configured at that provider boundary.

## Hook arguments

| Argument | Type | Details |
| --- | --- | --- |
| id | string or undefined | Episode ID by default; undefined disables the request. |
| grain | optional | Omit for an episode; use the raw-alert grain for an individual alert. |

The grain defaults to episodes. Set `episodes: false` when the workflow targets an individual raw alert.

## TypeScript signature

```ts
(id: string | undefined, grain: { episodes: false; }): OvokRequestState<SignalsRawAlert>
(id?: string, grain?: { episodes?: true; }): OvokRequestState<SignalsAlert>
```

## Request state

The hook returns an OvokRequestState whose data is a SignalsAlert by default or a SignalsRawAlert when `{ episodes: false }` is selected. The remaining fields are data, loading, error, and reload.

| Field | Meaning |
| --- | --- |
| `data` | The selected episode or raw alert, or undefined before the request returns. |
| `loading` | Whether the alert lookup is in progress. |
| `error` | Normalized request error, if one occurred. |
| `reload` | Repeats the lookup for the current ID and grain. |

## Request behavior

The hook loads when its required inputs are available and reloads when those inputs change. Use `reload` for an explicit refresh; render loading, error, and successful no-result states separately.

## Example

Handle the hook's loading and error states before rendering the result.

```tsx
import { useSignalsAlert } from '@ovok/core';

export function EpisodeSummary({ id }: { id: string }) {
  const { data, loading, error, reload } = useSignalsAlert(id);
  if (loading) return <p>Loading alert…</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return <section><pre>{JSON.stringify(data, null, 2)}</pre><button onClick={reload}>Refresh</button></section>;
}

// For an individual raw alert, call useSignalsAlert(id, { episodes: false }).
```

That overload returns `SignalsRawAlert` data:

```tsx
import { useSignalsAlert } from '@ovok/core';

export function RawAlertSummary({ id }: { id: string }) {
  const { data, loading, error } = useSignalsAlert(id, { episodes: false });
  if (loading) return <p>Loading raw alert…</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return <p>{data?.id ?? 'Raw alert not found'}</p>;
}
```

## Related

- [Generated API reference](../reference/symbols/hooks/use-signals-alert.mdx) for overloads and exact input and response types.
- [React applications](../react-applications.md) for provider setup and application patterns.
- [Hook guide index](index.md) for related hooks.
