---
title: "BluetoothStateNoticeProps"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# BluetoothStateNoticeProps

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { BluetoothStateNoticeProps } from '@ovok/native/ui';
```

### TypeScript shape

```ts
interface BluetoothStateNoticeProps extends OvokUiProps {
    bleManager?: BleManager;
    requestPermission?: () => Promise<boolean>;
    onOpenSettings?: () => Promise<void> | void;
    title?: string;
    copy?: Partial<Record<"on" | "unsupported" | "unauthorized" | "off", {
        heading?: string;
        body?: string;
        action?: string;
    }>>;
    settingsAction?: string;
    testID?: string;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `bleManager` | `BleManager` | Optional. — |
| `requestPermission` | `() => Promise<boolean>` | Optional. — |
| `onOpenSettings` | `() => Promise<void> \| void` | Optional. — |
| `title` | `string` | Optional. — |
| `copy` | `Partial<Record<"on" \| "unsupported" \| "unauthorized" \| "off", { heading?: string; body?: string; action?: string; }>>` | Optional. — |
| `settingsAction` | `string` | Optional. — |
| `testID` | `string` | Optional. — |
| `theme` | `OvokThemeOverride` | Optional. A partial theme is merged with the active react-native-paper theme. |
| `slots` | `Partial<OvokUiSlots>` | Optional. Replace individual primitives without forking an SDK component. |
### Learn the workflow

Continue with [Ui And Data](../../../../guide/ui-modules.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/ui/components/bluetooth-state-notice.tsx#L14).