# LanguageSwitcher

A provider component that manages language selection state through React Context API. Serves as the main container for language option components with automatic state management and theme integration.

## Basic Example

```typescript
import { LanguageSwitcher } from "@ovok/native";
import * as React from "react";
import { Text } from "react-native-paper";

const BasicLanguageSwitcher = () => {
  const [selectedLanguage, setSelectedLanguage] = React.useState("en_US");

  return (
    <LanguageSwitcher
      selectedLanguage={selectedLanguage}
      onLanguageChange={setSelectedLanguage}
    >
      <LanguageSwitcher.Option value="en_US">
        <LanguageSwitcher.Option.RadioButton />
        <LanguageSwitcher.Option.Label>English</LanguageSwitcher.Option.Label>
        <LanguageSwitcher.Option.Flag>
          <Text>🇺🇸</Text>
        </LanguageSwitcher.Option.Flag>
      </LanguageSwitcher.Option>

      <LanguageSwitcher.Option value="de_DE">
        <LanguageSwitcher.Option.RadioButton />
        <LanguageSwitcher.Option.Label>German</LanguageSwitcher.Option.Label>
        <LanguageSwitcher.Option.Flag>
          <Text>🇩🇪</Text>
        </LanguageSwitcher.Option.Flag>
      </LanguageSwitcher.Option>
    </LanguageSwitcher>
  );
};

export default BasicLanguageSwitcher;
```

## Props

| Name               | Type                         | Required | Default | Description                              |
| ------------------ | ---------------------------- | -------- | ------- | ---------------------------------------- |
| `selectedLanguage` | `string`                     | ✓        | -       | Currently selected language code         |
| `onLanguageChange` | `(language: string) => void` | ✓        | -       | Callback when language selection changes |
| `children`         | `React.ReactNode`            | -        | -       | Language option components to display    |
| `style`            | `StyleProp<ViewStyle>`       | -        | -       | Custom container styles                  |

_Inherits all props from [`ViewProps`](https://reactnative.dev/docs/view#props)_

## Compound Components

- [**`LanguageSwitcher.Option`**](/native-sdk/components/language-switcher/language-switcher-option) - Individual language selection option
- [**`LanguageSwitcher.Option.Flag`**](/native-sdk/components/language-switcher/flag) - Flag display component
- [**`LanguageSwitcher.Option.Label`**](/native-sdk/components/language-switcher/label) - Language name display
- [**`LanguageSwitcher.Option.RadioButton`**](/native-sdk/components/language-switcher/radio-button) - Radio button control
