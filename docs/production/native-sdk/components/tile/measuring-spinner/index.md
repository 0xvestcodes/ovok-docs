---
title: Tile.MeasuringSpinner
description: Loading indicator component for active measurement states
sidebar_position: 6
---

# Tile.MeasuringSpinner

Simple loading indicator component that displays during active measurements, providing visual feedback that the device is currently taking a measurement.

## Quick Example

```tsx
import { Tile } from "@ovok/native";
import React from "react";

const MeasuringSpinnerExample = () => {
  return (
    <Tile isMeasuring={true}>
      <Tile.MeasuringSpinner testID="measurement-spinner" />
    </Tile>
  );
};

export default MeasuringSpinnerExample;
```

## Props

| Prop     | Type     | Required | Default | Description                           |
| -------- | -------- | -------- | ------- | ------------------------------------- |
| `testID` | `string` | -        | -       | Test identifier for automated testing |

_Inherits all `ActivityIndicatorProps` from React Native Paper_

## Component Behavior

The MeasuringSpinner component:

1. **Size**: Defaults to the small size; `ActivityIndicatorProps` can override it
2. **Color**: Defaults to the theme primary color; `ActivityIndicatorProps` can override it
3. **Animation**: Continuous rotation animation indicating active measurement
4. **Integration**: Designed to replace other content during measurement state

## Styling

### Theme Colors Used

- `theme.colors.primary` - Spinner color for brand consistency

## Related Components

- [Tile.MeasuredValue](/native-sdk/components/tile/measured-value) - Result display after measurement
- [Tile.Status](/native-sdk/components/tile/status) - Device status when not measuring
- [Tile.CompleteAnimation](/native-sdk/components/tile/complete-animation) - Success animation after measurement
