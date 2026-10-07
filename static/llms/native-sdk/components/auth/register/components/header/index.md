# Register.Header

The header component provides title and description sections for the registration interface.

## Usage

### Default Header

```tsx
import { Register } from "@ovok/native";
import React from "react";

const DefaultHeader = () => {
  return (
    <Register.Header>
      <Register.Header.Title />
      <Register.Header.Description />
    </Register.Header>
  );
};

export default DefaultHeader;
```

## Props

### Register.Header Props

| Prop       | Type                   | Default     | Description                               |
| ---------- | ---------------------- | ----------- | ----------------------------------------- |
| `style`    | `StyleProp<ViewStyle>` | `undefined` | Custom container style                    |
| `testID`   | `string`               | `undefined` | Test identifier                           |
| `children` | `ReactNode`            | -           | Header content (Title, Description, etc.) |

## Sub-components

- **[Register.Header.Title](/native-sdk/components/auth/register/components/header/title)**: Registration page title
- **[Register.Header.Description](/native-sdk/components/auth/register/components/header/description)**: Registration page description

## Features

- **Flexible Layout**: Customizable container with theme-aware spacing
- **Default Content**: Built-in translated title and description
- **Custom Content**: Support for custom title and description text
- **Theme Integration**: Consistent spacing using app theme
- **Accessibility**: Proper heading hierarchy for screen readers

## Layout

The header uses a vertical layout with theme-based spacing between title and description components. The default gap is `theme.spacing(4)`.

## Localization

Default content uses these translation keys:

- Title: `"register.title"`
- Description: `"register.subtitle"`
