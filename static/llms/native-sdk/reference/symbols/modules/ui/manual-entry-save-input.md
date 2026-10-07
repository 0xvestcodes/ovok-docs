---
title: "ManualEntrySaveInput"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# ManualEntrySaveInput

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { ManualEntrySaveInput } from '@ovok/native/ui';
```

### TypeScript shape

```ts
interface ManualEntrySaveInput {
    measurementTypeKey: MeasurementTypeKey;
    data: Record<string, number>;
    recordedAt: Date;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `measurementTypeKey` | `MeasurementTypeKey` | — |
| `data` | `Record<string, number>` | — |
| `recordedAt` | `Date` | — |
### Learn the workflow

Continue with [Ui And Data](../../../../guide/ui-modules.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/ui/components/manual-entry-form.tsx#L17).