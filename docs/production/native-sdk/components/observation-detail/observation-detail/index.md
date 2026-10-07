# ObservationDetail

A scrollable container component designed for displaying healthcare observation data with automatic safe area handling and theme-based spacing. Serves as the main container for compound observation detail components.

## Basic Example

```typescript
import { ObservationDetail } from "@ovok/native";
import * as React from "react";

const mappedData = {
  effectiveDateTime: "2021-01-01",
  systolic: 120,
  diastolic: 80,
  heartRate: 70,
  deviceName: "Blood Pressure Monitor",
};

const MedicalObservation = () => {
  return (
    <ObservationDetail>
      <ObservationDetail.DateTime dateTime={mappedData.effectiveDateTime} />

      <ObservationDetail.DataContainer>
        <ObservationDetail.SingleCardDataRow
          label="Systolic (mmHg)"
          value={mappedData.systolic.toString()}
        />
        <ObservationDetail.SingleCardDataRow
          label="Diastolic (mmHg)"
          value={mappedData.diastolic.toString()}
        />
        <ObservationDetail.SingleCardDataRow
          label="Heart Rate (bpm)"
          value={mappedData.heartRate.toString()}
        />

        <ObservationDetail.Resource title={mappedData.deviceName} />
      </ObservationDetail.DataContainer>
    </ObservationDetail>
  );
};

export default MedicalObservation;
```

## Props

| Name                    | Type                   | Required | Default | Description                              |
| ----------------------- | ---------------------- | -------- | ------- | ---------------------------------------- |
| `children`              | `React.ReactNode`      | -        | -       | Observation detail components to display |
| `contentContainerStyle` | `StyleProp<ViewStyle>` | -        | -       | Custom styles for scroll content         |

_Inherits all props from [`ScrollViewProps`](https://reactnative.dev/docs/scrollview#props)_

## Styling

### Theme Colors Used

- `theme.spacing(4)` - Container padding (16px default)
- `theme.spacing(3)` - Gap between child elements (12px default)
- Safe area bottom inset - Additional bottom padding
