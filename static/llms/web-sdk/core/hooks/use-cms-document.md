---
title: "useCmsDocument"
description: "Loads one published CMS document from a collection by slug."
---

# useCmsDocument

Loads one published CMS document from a collection by slug.

## When to use it

An undefined or empty slug disables the request. Locale defaults to the runtime locale; options can scope tenant and environment or allow signed-out reads.

## Setup

Call it from a client-side React component below `OvokProvider` so it uses the client configured at that provider boundary.

## Hook arguments

| Argument | Type | Details |
| --- | --- | --- |
| `collection` | `string` | CMS collection containing the document. |
| `slug` | `string \| undefined` | Document slug; an undefined or empty slug disables the request. |
| `options` (optional) | `OvokCmsOptions` | Locale, tenant, environment, and signed-out access options. |

## TypeScript signature

```ts
<T extends object = OvokCmsDocument>(collection: string, slug: string | undefined, options?: OvokCmsOptions): OvokRequestState<T>
```

## Request state

The response payload is `T`. A successful empty result, a failed request, and a request that has not returned data are distinct states.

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
import { useCmsDocument } from '@ovok/core';

export function CmsDocumentExample({ collection, slug, options }: { collection: Parameters<typeof useCmsDocument>[0]; slug: Parameters<typeof useCmsDocument>[1]; options?: Parameters<typeof useCmsDocument>[2] }) {
  const { data, loading, error, reload } = useCmsDocument(collection, slug, options);
  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return <section><button onClick={reload}>Reload</button><pre>{JSON.stringify(data, null, 2)}</pre></section>;
}
```

## Related

- [Generated API reference](../reference/symbols/hooks/use-cms-document.mdx) for overloads and exact input and response types.
- [React applications](../react-applications.md) for provider setup and application patterns.
- [Hook guide index](index.md) for related hooks.
