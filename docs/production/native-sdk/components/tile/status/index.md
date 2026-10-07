---
title: Tile.Status
description: Device connection status indicator with colored text and localized messages
sidebar_position: 8
---

# Tile.Status

Device connection status indicator that displays the current state of a Bluetooth measurement device with color-coded text and localized status messages.

## Quick Example

```tsx
import { DeviceStatus, Tile } from "@ovok/native";
import React from "react";

const StatusExample = () => {
  return (
    <Tile>
      <Tile.Status status={DeviceStatus.CONNECTED} testID="device-status" />
    </Tile>
  );
};

export default StatusExample;
```

## Props

| Prop     | Type           | Required | Default | Description                      |
| -------- | -------------- | -------- | ------- | -------------------------------- |
| `status` | `DeviceStatus` | ✓        | -       | Current device connection status |

The public type is shaped from React Native Paper `TextProps`, but the renderer is React Native `Text`. Use the shared text props that React Native supports; Paper-only typography behavior is not part of this component's runtime contract.

## Device Status Types

The component supports these device status values:

### DeviceStatus.CONNECTED

- **Color**: Green (700 shade)
- **Meaning**: Device is connected and ready for measurement
- **Translation Key**: `tile.status.connected`

### DeviceStatus.DISCONNECTED

- **Color**: Red (700 shade)
- **Meaning**: Device is not connected or out of range
- **Translation Key**: `tile.status.disconnected`

### DeviceStatus.MEASURING

- **Color**: Blue (700 shade)
- **Meaning**: Device is actively taking a measurement
- **Translation Key**: `tile.status.measuring`

### DeviceStatus.LOW_BATTERY

- **Color**: Orange (700 shade)
- **Meaning**: Device battery is low and needs charging
- **Translation Key**: `tile.status.low_battery`

## Component Behavior

The Status component:

1. **Color Mapping**: Automatically maps device status to appropriate theme colors
2. **Text Display**: Shows localized status text based on the status value
3. **Typography**: Uses small, consistent text styling (12px, regular weight)
4. **Color Memoization**: Optimizes color calculations for performance

## Localization

### Translation keys supplied by the app

The component uses these translation keys:

```json
{
  "tile": {
    "status": {
      "connected": "Connected",
      "disconnected": "Disconnected",
      "measuring": "Measuring...",
      "low_battery": "Low Battery"
    }
  }
}
```

- `tile.status.connected` - Device is connected and ready
- `tile.status.disconnected` - Device is not connected
- `tile.status.measuring` - Device is actively measuring
- `tile.status.low_battery` - Device battery is low

The SDK requests these keys through the app's `react-i18next` resources; it
does not ship the English strings shown above. If a key is missing, the raw key
may be rendered.

## Styling

### Theme Colors Used

- `theme.colors.green[700]` - Connected status
- `theme.colors.red[700]` - Disconnected status
- `theme.colors.blue[700]` - Measuring status
- `theme.colors.orange[700]` - Low battery status

## Color Accessibility

The component uses semantic colors that provide clear meaning:

- **Green**: Positive state (connected/ready)
- **Red**: Error state (disconnected/unavailable)
- **Blue**: Active state (measuring/in progress)
- **Orange**: Warning state (low battery/attention needed)

The 700 shades are defaults, not a contrast guarantee. Check the actual palette
against the app's background in every supported theme.

## Related Components

- [Tile.MeasuringSpinner](/native-sdk/components/tile/measuring-spinner) - Visual indicator for measuring state
- [Tile.NoMeasuredValue](/native-sdk/components/tile/no-measured-value) - Placeholder when device is disconnected
- [Tile.MeasuredValue](/native-sdk/components/tile/measured-value) - Result display when measurement completes
