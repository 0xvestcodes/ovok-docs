---
title: "BackgroundSyncSettingProps"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# BackgroundSyncSettingProps

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { BackgroundSyncSettingProps } from '@ovok/native/ui';
```

### TypeScript shape

```ts
interface BackgroundSyncSettingProps extends OvokUiProps, UseBackgroundSyncOptions {
    title?: string;
    description?: React.ReactNode;
    statusLabels?: Partial<Record<"on" | "restricted" | "blocked" | "off", string>>;
    reasonLabels?: Partial<Record<string, string>>;
    testID?: string;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `title` | `string` | Optional. — |
| `description` | `React.ReactNode` | Optional. — |
| `statusLabels` | `Partial<Record<"on" \| "restricted" \| "blocked" \| "off", string>>` | Optional. — |
| `reasonLabels` | `Partial<Record<string, string>>` | Optional. — |
| `testID` | `string` | Optional. — |
| `theme` | `OvokThemeOverride` | Optional. A partial theme is merged with the active react-native-paper theme. |
| `slots` | `Partial<OvokUiSlots>` | Optional. Replace individual primitives without forking an SDK component. |
| `enabled` | `boolean` | Optional. — |
| `canEnable` | `() => Promise<boolean>` | Optional. — |
| `onEnabledChange` | `(enabled: boolean) => Promise<void> \| void` | Optional. — |
### Learn the workflow

Continue with [Ui And Data](../../../../guide/ui-modules.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/ui/components/background-sync-setting.tsx#L14).