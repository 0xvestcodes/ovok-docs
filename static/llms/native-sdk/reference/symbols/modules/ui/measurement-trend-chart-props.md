---
title: "MeasurementTrendChartProps"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# MeasurementTrendChartProps

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { MeasurementTrendChartProps } from '@ovok/native/ui';
```

### TypeScript shape

```ts
interface MeasurementTrendChartProps extends OvokUiProps {
    readings: readonly MeasurementReading[];
    normalRange?: readonly [
        number,
        number
    ];
    thresholds?: readonly number[];
    width?: number;
    height?: number;
    testID?: string;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `readings` | `readonly MeasurementReading[]` | — |
| `normalRange` | `readonly [ number, number ]` | Optional. — |
| `thresholds` | `readonly number[]` | Optional. — |
| `width` | `number` | Optional. — |
| `height` | `number` | Optional. — |
| `testID` | `string` | Optional. — |
| `theme` | `OvokThemeOverride` | Optional. A partial theme is merged with the active react-native-paper theme. |
| `slots` | `Partial<OvokUiSlots>` | Optional. Replace individual primitives without forking an SDK component. |
### Learn the workflow

Continue with [Ui And Data](../../../../guide/ui-modules.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/ui/components/measurement-trend-chart.tsx#L13).