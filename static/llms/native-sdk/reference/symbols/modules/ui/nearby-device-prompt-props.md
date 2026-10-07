---
title: "NearbyDevicePromptProps"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# NearbyDevicePromptProps

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { NearbyDevicePromptProps } from '@ovok/native/ui';
```

### TypeScript shape

```ts
interface NearbyDevicePromptProps extends OvokUiProps {
    storage: PairedDeviceStorage;
    storageKey?: string;
    declinedStorageKey?: string;
    enabled?: boolean;
    hint?: string;
    onPaired?: (device: RuntimeDevice) => void;
    onError?: (error: Error, device?: RuntimeDevice) => void;
    labels?: Record<string, string>;
    testID?: string;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `storage` | `PairedDeviceStorage` | — |
| `storageKey` | `string` | Optional. — |
| `declinedStorageKey` | `string` | Optional. — |
| `enabled` | `boolean` | Optional. — |
| `hint` | `string` | Optional. — |
| `onPaired` | `(device: RuntimeDevice) => void` | Optional. — |
| `onError` | `(error: Error, device?: RuntimeDevice) => void` | Optional. — |
| `labels` | `Record<string, string>` | Optional. — |
| `testID` | `string` | Optional. — |
| `theme` | `OvokThemeOverride` | Optional. A partial theme is merged with the active react-native-paper theme. |
| `slots` | `Partial<OvokUiSlots>` | Optional. Replace individual primitives without forking an SDK component. |
### Learn the workflow

Continue with [Ui And Data](../../../../guide/ui-modules.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/ui/components/nearby-device-prompt.tsx#L24).