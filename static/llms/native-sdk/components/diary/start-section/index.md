# DiaryCard.StartSection

The `DiaryCard.StartSection` component provides a horizontal layout container for the header section of diary cards. It manages the placement of icons, labels, and optional right-side content with automatic fallback to an arrow icon when no right content is provided.

## Basic Example

```tsx
import { MeasurementTypeKey } from "@ovok/core";
import { DiaryCard } from "@ovok/native";
import * as React from "react";

const BasicDiaryCardStartSectionExample = () => {
  return (
    <DiaryCard.StartSection
      left={() => (
        <DiaryCard.TaskIcon
          measurementTypeKey={MeasurementTypeKey.bloodPressure}
        />
      )}
    />
  );
};

export default BasicDiaryCardStartSectionExample;
```

## Props

Uses the standalone `StartSectionProps` type. It is not a general `ViewProps`
forwarding wrapper.

### Primary Props

| Prop          | Type                        | Default     | Description                                           |
| ------------- | --------------------------- | ----------- | ----------------------------------------------------- |
| `style`       | `ViewStyle`                 | `undefined` | Additional styles to apply to the container           |
| `left`        | `() => JSX.Element \| null` | `undefined` | Function returning left-side content (typically icon) |
| `right`       | `() => JSX.Element \| null` | `undefined` | Function returning right-side content                 |
| `rightTestID` | `string`                    | `undefined` | Test ID for the default right arrow icon              |
| `testID`      | `string`                    | `undefined` | Test ID for the container                             |

## Component Behavior

### Icon Integration

- **Default Arrow**: Uses `ArrowRight2` from `iconsax-react-nativejs`
- **Arrow Styling**: 20px size with `theme.colors.onSurfaceDisabled` color
- **Theme Integration**: Arrow color adapts to current theme

## Styling

### Default Styles

```tsx
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
```

## Related Components

- [DiaryCard](/native-sdk/components/diary/diary-card) - Parent container component
- [DiaryCard.NoData](/native-sdk/components/diary/no-data) - Empty state component
- [Tile.TaskIcon](/native-sdk/components/tile/task-icon) - Inherited icon component
