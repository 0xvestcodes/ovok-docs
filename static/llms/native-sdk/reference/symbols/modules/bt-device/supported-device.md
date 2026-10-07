---
title: "SupportedDevice"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SupportedDevice

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { SupportedDevice } from '@ovok/native/bt-device';
```

### TypeScript shape

```ts
type SupportedDevice = {
    name: string;
    nameKey: string;
    manufacturer: string;
    manufacturerKey: string;
    logo: string;
    creditsForImage: string;
    standardProfile?: true;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `name` | `string` | — |
| `nameKey` | `string` | — |
| `manufacturer` | `string` | — |
| `manufacturerKey` | `string` | — |
| `logo` | `string` | — |
| `creditsForImage` | `string` | — |
| `standardProfile` | `true` | Optional. — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-device/constants/supported-devices.ts#L98).