---
title: "useLegalPage"
description: "Loads one document from the legal-pages CMS collection."
---

# useLegalPage

Loads one document from the legal-pages CMS collection.

## When to use it

Signed-out reads default to allowed unless explicitly overridden; an undefined slug disables the lookup.

## Setup

Call it from a client-side React component below `OvokProvider` so it uses the client configured at that provider boundary.

## Hook arguments

| Argument | Type | Details |
| --- | --- | --- |
| `slug` | `string \| undefined` | Legal-page slug; undefined disables the lookup. |
| `options` (optional) | `OvokCmsOptions` | CMS options; signed-out access defaults to true. |

## TypeScript signature

```ts
(slug: string | undefined, options?: OvokCmsOptions): OvokRequestState<OvokCmsDocument>
```

## Request state

The response payload is `OvokCmsDocument`. A successful empty result, a failed request, and a request that has not returned data are distinct states.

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
import { useLegalPage } from '@ovok/core';

export function LegalPageExample({ slug, options }: { slug: Parameters<typeof useLegalPage>[0]; options?: Parameters<typeof useLegalPage>[1] }) {
  const { data, loading, error, reload } = useLegalPage(slug, options);
  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return <section><button onClick={reload}>Reload</button><pre>{JSON.stringify(data, null, 2)}</pre></section>;
}
```

## Related

- [Generated API reference](../reference/symbols/hooks/use-legal-page.mdx) for overloads and exact input and response types.
- [React applications](../react-applications.md) for provider setup and application patterns.
- [Hook guide index](index.md) for related hooks.
