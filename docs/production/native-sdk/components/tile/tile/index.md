---
title: Tile Component
description: Main container component for displaying measurement data with interactive states and visual feedback
sidebar_position: 1
---

# Tile Component

The main container component that provides the foundation for displaying measurement data with interactive states, visual feedback, and consistent styling.

## Quick Example

```tsx
import { MeasurementTypeKey } from "@ovok/core";
import { Tile, useAppTheme } from "@ovok/native";
import React from "react";
import { StyleSheet, View } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

const BasicTileExample = () => {
  const theme = useAppTheme();

  return (
    <View style={styles.container}>
      <Tile
        style={[
          {
            backgroundColor: theme.colors.surface,
          },
        ]}
        isMeasuring={true}
        isOtherDeviceMeasuring={false}
        testID="measurement-tile"
      >
        <Tile.StartSection
          isCompleted={false}
          left={() => (
            <Tile.TaskIcon
              measurementTypeKey={MeasurementTypeKey.bloodPressure}
            />
          )}
        />
        <Tile.Title>Blood Pressure Measurement</Tile.Title>
        <Tile.NoMeasuredValue />
      </Tile>
    </View>
  );
};

export default BasicTileExample;
```

## Props

| Prop                     | Type        | Required | Default | Description                                     |
| ------------------------ | ----------- | -------- | ------- | ----------------------------------------------- |
| `children`               | `ReactNode` | -        | -       | Child components to render within the tile      |
| `isMeasuring`            | `boolean`   | -        | `false` | Whether device is actively measuring            |
| `isOtherDeviceMeasuring` | `boolean`   | -        | `false` | Whether another device is measuring (dims tile) |
| `testID`                 | `string`    | -        | -       | Test identifier for automated testing           |
| `style`                  | `StyleProp` | -        | -       | Additional container style, applied after defaults |

The public type inherits from a React Native SVG `ViewProps` type, which excludes
`pointerEvents` and `hitSlop`; the implementation forwards only `testID` and the
computed `style` to its underlying React Native `View`. Do not rely on other inherited
view props being forwarded.

## Component Behavior

The Tile component automatically adjusts its visual appearance based on the measurement state:

1. **Normal State**: Standard appearance with surface background and subtle shadow
2. **Measuring State** (`isMeasuring={true}`): Enhanced elevation and z-index for prominence
3. **Other Device Measuring** (`isOtherDeviceMeasuring={true}`): Reduced opacity (50%) to indicate inactive state
4. **Content Layout**: Uses flex gap spacing between child components for consistent alignment

The component serves as a container that manages visual states while delegating specific functionality to its child components. It does not add an accessibility role or label; provide those on interactive children.

## Localization

This component does not use any localization keys directly. Localization is handled by child components like `Tile.Title`, `Tile.NoMeasuredValue`, and `Tile.Status`.

## Styling

### Theme Colors Used

- `theme.colors.surface` - Main background color of the tile
- `theme.colors.outlineVariant` - Border color for subtle outline
- `theme.colors.shadow` - Shadow color for depth effect
- `theme.spacing(4)` - Internal padding around content
- `theme.spacing(2)` - Gap between child components
- `theme.borderRadius(4)` - Rounded corner radius

## Visual States

### Normal State

- Standard surface background
- Subtle border and shadow
- All child components fully visible

### Measuring State

- Enhanced elevation (zIndex: 10, elevation: 10)
- Draws attention to active measurement
- Usually combined with `Tile.MeasuringSpinner`

### Inactive State (Other Device Measuring)

- Reduced opacity (50%)
- Indicates this tile is not currently active
- Prevents user interaction confusion

## Child Components

The Tile component is designed to work with these specific child components:

- `Tile.StartSection` - Header with task icon and completion state
- `Tile.Title` - Measurement task title
- `Tile.MeasuredValue` - Displayed measurement results
- `Tile.MeasuringSpinner` - Loading indicator during measurement
- `Tile.NoMeasuredValue` - Placeholder for missing data
- `Tile.Status` - Device connection status
- `Tile.CompleteAnimation` - Success animation overlay
- `Tile.TaskIcon` - Measurement type icons

## Related Components

- [Tile.StartSection](/native-sdk/components/tile/start-section) - Header section component
- [Tile.Title](/native-sdk/components/tile/title) - Title display component
- [Tile.MeasuredValue](/native-sdk/components/tile/measured-value) - Value display component
