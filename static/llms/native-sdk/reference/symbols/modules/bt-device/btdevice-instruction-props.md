---
title: "BTDeviceInstructionProps"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# BTDeviceInstructionProps

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { BTDeviceInstructionProps } from '@ovok/native/bt-device-instructions';
```

### TypeScript shape

```ts
type BTDeviceInstructionProps = Omit<PDFViewerProps, "sourceURI"> & {
    deviceType: IntegratedDevices;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `testID` | `string` | Optional. — |
| `containerStyle` | `StyleProp<ViewStyle>` | Optional. — |
| `deviceType` | `IntegratedDevices` | — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-device/types/btdevice-instruction-props.ts#L4).