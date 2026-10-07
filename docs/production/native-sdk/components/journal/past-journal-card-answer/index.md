# PastJournalCard.Answer

The `PastJournalCard.Answer` component renders the answer text of a past journal entry with a subtle color.

## Basic Example

```tsx
import { PastJournalCard } from "@ovok/native";
import * as React from "react";

const Example = () => {
  return (
    <PastJournalCard.Answer>
      I felt energetic and went for a walk.
    </PastJournalCard.Answer>
  );
};
export default Example;
```

## Props

Extends `TextProps<"bodyLarge">` from `react-native-paper`.

### Primary Props

| Prop       | Type                   | Default     | Description       |
| ---------- | ---------------------- | ----------- | ----------------- |
| `children` | `ReactNode`            | `undefined` | Answer content    |
| `style`    | `StyleProp<TextStyle>` | `undefined` | Accepted by the type, but the component's internal color/font style wins; wrap it in your own text when custom styling is required |

## Styling

### Theme Colors Used

- `theme.colors.onSurfaceDisabled`: Text color

### Default Styles

```tsx
fontSize: 14;
fontWeight: "400";
```

## Related Components

- [PastJournalCard](/native-sdk/components/journal/past-journal-card)
- [PastJournalCard.Title](/native-sdk/components/journal/past-journal-card-title)
- [PastJournalCard.Date](/native-sdk/components/journal/past-journal-card-date)
