---
title: "OvokRequestState"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokRequestState

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { OvokRequestState } from '@ovok/core';
```

### TypeScript shape

```ts
type OvokRequestState<T> = {
    data: T | undefined;
    loading: boolean;
    error: Error | undefined;
    reload: () => void;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `data` | `T \| undefined` | — |
| `loading` | `boolean` | — |
| `error` | `Error \| undefined` | — |
| `reload` | `(): void` | — |
### Learn the workflow

Continue with [React](../../../react.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/hooks/api-hooks.tsx#L25).