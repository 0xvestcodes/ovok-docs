---
title: "SupportedDeviceDefinition"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SupportedDeviceDefinition

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { SupportedDeviceDefinition } from '@ovok/native/bt-device';
```

### TypeScript shape

```ts
type SupportedDeviceDefinition = SupportedDevice & {
    id: string;
    acceptedDevices: readonly AcceptedDevice[];
    measurementTypes: readonly MeasurementTypeKey[];
    manualUrl?: string;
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
| `id` | `string` | — |
| `acceptedDevices` | `readonly AcceptedDevice[]` | Ready to pass directly to BTProvider.acceptedDevices. |
| `measurementTypes` | `readonly MeasurementTypeKey[]` | — |
| `manualUrl` | `string` | Optional. — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-device/constants/supported-devices.ts#L108).