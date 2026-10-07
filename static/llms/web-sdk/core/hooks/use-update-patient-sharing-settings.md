---
title: "useUpdatePatientSharingSettings"
description: "Updates patient-sharing settings and returns the saved settings."
---

# useUpdatePatientSharingSettings

Updates patient-sharing settings and returns the saved settings.

## When to use it

Use the returned settings as the confirmed form state.

## Setup

Call it from a client-side React component below `OvokProvider` so it uses the client configured at that provider boundary.

## Hook arguments

The hook takes no configuration arguments. Call `mutate(payload)` when the user or workflow is ready to run the operation; the payload and result types are shown below.

## TypeScript signature

```ts
(): OvokMutationState<PatientSharingSettingsUpdate, PatientSharingSettings>
```

## Mutation state

The operation runs only when you call `mutate(payload)`. The payload type is `PatientSharingSettingsUpdate`; the returned promise and `data` carry `PatientSharingSettings`.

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
import { useUpdatePatientSharingSettings } from '@ovok/core';

type Input = Parameters<ReturnType<typeof useUpdatePatientSharingSettings>['mutate']>[0];

export function UpdatePatientSharingSettingsExample({ input }: { input: Input }) {
  const { mutate, loading, error } = useUpdatePatientSharingSettings();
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

- [Generated API reference](../reference/symbols/hooks/use-update-patient-sharing-settings.mdx) for overloads and exact input and response types.
- [React applications](../react-applications.md) for provider setup and application patterns.
- [Hook guide index](index.md) for related hooks.
