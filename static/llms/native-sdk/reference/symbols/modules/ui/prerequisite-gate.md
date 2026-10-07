---
title: "PrerequisiteGate"
description: "Loads host-defined, account-scoped prerequisites before rendering children.\nThis is a UI gate only; backend authorization remains authoritative."
---

# PrerequisiteGate

Loads host-defined, account-scoped prerequisites before rendering children.
This is a UI gate only; backend authorization remains authoritative.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { PrerequisiteGate } from '@ovok/native/ui';
```

### TypeScript signatures

```ts
<T>({ scopeKey, check, pending, renderRequired, onError, children, }: PrerequisiteGateProps<T>): React.JSX.Element
```

| Parameter | Type | Details |
| --- | --- | --- |
| `__0` | `PrerequisiteGateProps<T>` | — |

**Returns:** `React.JSX.Element`.

### Learn the workflow

Continue with [Ui Modules](/native-sdk/guide/ui-modules) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/ui/components/prerequisite-gate.tsx#L31).