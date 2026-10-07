---
title: "useUpdateSlimThresholdV2"
description: "Updates project-level Slim thresholds."
---

# useUpdateSlimThresholdV2

Updates project-level Slim thresholds.

## When to use it

Use the returned server value as the confirmed threshold state.

## Setup

Call it from a client-side React component below `OvokProvider` so it uses the client configured at that provider boundary.

## Hook arguments

The hook takes no configuration arguments. Call `mutate(payload)` when the user or workflow is ready to run the operation; the payload and result types are shown below.

## TypeScript signature

```ts
(): OvokMutationState<SlimThresholdV2Update, SlimThresholdV2>
```

## Mutation state

The operation runs only when you call `mutate(payload)`. The payload type is `SlimThresholdV2Update`; the returned promise and `data` carry `SlimThresholdV2`.

| Field | Meaning |
| --- | --- |
| `data` | Latest successful result, or undefined before success. |
| `loading` | Whether the mutation is running. |
| `error` | Normalized Error from the latest failure. |
| `mutate` | Starts the operation, resolves with its result, and rejects on failure. |
| `reset` | Clears mutation data and error state. |

## Request behavior

The mutation is explicit: collect and validate the input in your UI, disable repeated submission while `loading` is true, handle the rejected promise, and render `error` near the action.

## Example

Call the mutation from an event handler and show its error beside the action.

```tsx
import { useUpdateSlimThresholdV2 } from '@ovok/core';

type Input = Parameters<ReturnType<typeof useUpdateSlimThresholdV2>['mutate']>[0];

export function UpdateSlimThresholdV2Example({ input }: { input: Input }) {
  const { mutate, loading, error } = useUpdateSlimThresholdV2();
  async function submit() {
    try { await mutate(input); } catch { /* The hook exposes the error below. */ }
  }
  return <section>
    <button disabled={loading} onClick={() => void submit()}>Submit</button>
    {error && <p role="alert">{error.message}</p>}
  </section>;
}
```

## Related

- [Generated API reference](../reference/symbols/hooks/use-update-slim-threshold-v2.mdx) for overloads and exact input and response types.
- [React applications](../react-applications.md) for provider setup and application patterns.
- [Hook guide index](index.md) for related hooks.
