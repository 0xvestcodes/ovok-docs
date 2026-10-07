---
title: "SupportedDevicesCatalogListProps"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SupportedDevicesCatalogListProps

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { SupportedDevicesCatalogListProps } from '@ovok/native/ui';
```

### TypeScript shape

```ts
interface SupportedDevicesCatalogListProps extends OvokUiProps {
    devices?: readonly SupportedDeviceDefinition[];
    onSelect?: (device: SupportedDeviceDefinition) => void;
    renderPhoto?: (device: SupportedDeviceDefinition) => React.ReactNode;
    renderCredit?: (device: SupportedDeviceDefinition) => React.ReactNode;
    renderMeasurementTypes?: (device: SupportedDeviceDefinition) => React.ReactNode;
    renderManual?: (device: SupportedDeviceDefinition) => React.ReactNode;
    renderPairingTips?: (device: SupportedDeviceDefinition) => React.ReactNode;
    labelForMeasurementType?: (type: string) => string;
    testID?: string;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `devices` | `readonly SupportedDeviceDefinition[]` | Optional. — |
| `onSelect` | `(device: SupportedDeviceDefinition) => void` | Optional. — |
| `renderPhoto` | `(device: SupportedDeviceDefinition) => React.ReactNode` | Optional. — |
| `renderCredit` | `(device: SupportedDeviceDefinition) => React.ReactNode` | Optional. — |
| `renderMeasurementTypes` | `(device: SupportedDeviceDefinition) => React.ReactNode` | Optional. — |
| `renderManual` | `(device: SupportedDeviceDefinition) => React.ReactNode` | Optional. — |
| `renderPairingTips` | `(device: SupportedDeviceDefinition) => React.ReactNode` | Optional. — |
| `labelForMeasurementType` | `(type: string) => string` | Optional. — |
| `testID` | `string` | Optional. — |
| `theme` | `OvokThemeOverride` | Optional. A partial theme is merged with the active react-native-paper theme. |
| `slots` | `Partial<OvokUiSlots>` | Optional. Replace individual primitives without forking an SDK component. |
### Learn the workflow

Continue with [Ui And Data](../../../../guide/ui-modules.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/ui/components/supported-devices-catalog-list.tsx#L17).