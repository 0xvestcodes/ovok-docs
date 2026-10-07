---
title: "useRemoveSignalsThreshold"
description: "Removes one Signals threshold for a patient and code."
---

# useRemoveSignalsThreshold

Removes one Signals threshold for a patient and code.

## When to use it

The required mutation payload includes a reason; the operation returns no body.

## Setup

Call it from a client-side React component below `OvokProvider` so it uses the client configured at that provider boundary.

## Hook arguments

The hook takes no configuration arguments. Call `mutate(payload)` when the user or workflow is ready to run the operation; the payload and result types are shown below.

## TypeScript signature

```ts
(): OvokMutationState<RemoveSignalsThresholdParams, void>
```

## Mutation state

The operation runs only when you call `mutate(payload)`. The payload type is `RemoveSignalsThresholdParams`; the promise resolves with no response body, so use its fulfillment to detect success.

| Field | Meaning |
| --- | --- |
| `data` | Always `undefined` because this operation has no response body; use the fulfilled `mutate` promise to detect success. |
| `loading` | Whether the mutation is running. |
| `error` | Normalized Error from the latest failure. |
| `mutate` | Starts the operation, resolves with its result, and rejects on failure. |
| `reset` | Clears mutation data and error state. |

## Request behavior

The mutation is explicit: collect and validate the input in your UI, disable repeated submission while `loading` is true, handle the rejected promise, and render `error` near the action.

## Example

Call the mutation from an event handler and show its error beside the action.

```tsx
import { useRemoveSignalsThreshold } from '@ovok/core';

type Input = Parameters<ReturnType<typeof useRemoveSignalsThreshold>['mutate']>[0];

export function RemoveSignalsThresholdExample({ input }: { input: Input }) {
  const { mutate, loading, error } = useRemoveSignalsThreshold();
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

- [Generated API reference](../reference/symbols/hooks/use-remove-signals-threshold.mdx) for overloads and exact input and response types.
- [React applications](../react-applications.md) for provider setup and application patterns.
- [Hook guide index](index.md) for related hooks.
