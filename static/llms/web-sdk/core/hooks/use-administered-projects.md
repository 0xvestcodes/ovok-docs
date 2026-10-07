---
title: "useAdministeredProjects"
description: "Loads a paginated list of projects the current client can administer."
---

# useAdministeredProjects

Loads a paginated list of projects the current client can administer.

## When to use it

Use page and count to move through the Slim page response.

## Setup

Call it from a client-side React component below `OvokProvider` so it uses the client configured at that provider boundary.

## Hook arguments

| Argument | Type | Details |
| --- | --- | --- |
| `params` (optional) | `{ page?: number; count?: number; }` | Optional page and count controls. |

## TypeScript signature

```ts
(params?: { page?: number; count?: number; }): OvokRequestState<SlimPage<OvokAdministeredProject>>
```

## Request state

The response payload is `SlimPage<OvokAdministeredProject>`. A successful empty result, a failed request, and a request that has not returned data are distinct states.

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
import { useAdministeredProjects } from '@ovok/core';

export function AdministeredProjectsExample({ params }: { params?: Parameters<typeof useAdministeredProjects>[0] }) {
  const { data, loading, error, reload } = useAdministeredProjects(params);
  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return <section><button onClick={reload}>Reload</button><pre>{JSON.stringify(data, null, 2)}</pre></section>;
}
```

## Related

- [Generated API reference](../reference/symbols/hooks/use-administered-projects.mdx) for overloads and exact input and response types.
- [React applications](../react-applications.md) for provider setup and application patterns.
- [Hook guide index](index.md) for related hooks.
