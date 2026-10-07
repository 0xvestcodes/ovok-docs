---
title: "useCapabilityStatement"
description: "Fetches the FHIR CapabilityStatement for the selected FHIR release."
---

# useCapabilityStatement

Fetches the FHIR CapabilityStatement for the selected FHIR release.

## When to use it

The version defaults to R4; change it when the configured server supports another release.

## Setup

Call it from a client-side React component below `OvokProvider` so it uses the client configured at that provider boundary.

## Hook arguments

| Argument | Type | Details |
| --- | --- | --- |
| `version` (optional) | `OvokFhirVersion` | FHIR release; defaults to R4. |

## TypeScript signature

```ts
(version?: OvokFhirVersion): OvokRequestState<CapabilityStatement>
```

## Request state

The response payload is `CapabilityStatement`. A successful empty result, a failed request, and a request that has not returned data are distinct states.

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
import { useCapabilityStatement } from '@ovok/core';

export function CapabilityStatementExample({ version }: { version?: Parameters<typeof useCapabilityStatement>[0] }) {
  const { data, loading, error, reload } = useCapabilityStatement(version);
  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return <section><button onClick={reload}>Reload</button><pre>{JSON.stringify(data, null, 2)}</pre></section>;
}
```

## Related

- [Generated API reference](../reference/symbols/hooks/use-capability-statement.mdx) for overloads and exact input and response types.
- [React applications](../react-applications.md) for provider setup and application patterns.
- [Hook guide index](index.md) for related hooks.
