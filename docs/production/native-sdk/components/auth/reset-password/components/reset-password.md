# ResetPassword Container

The main container component that provides keyboard awareness, safe area handling, and scrolling functionality for the password reset flow.

## Usage

### Basic Usage

```tsx
import { ResetPassword } from "@ovok/native";
import React from "react";

const BasicResetPasswordContainer = () => {
  return (
    <ResetPassword>
      <ResetPassword.Header>
        <ResetPassword.Header.Title />
        <ResetPassword.Header.Description />
      </ResetPassword.Header>

      <ResetPassword.Form
        onSuccess={(response) => console.log("Success:", response)}
        onError={(error) => console.error("Error:", error)}
      >
        <ResetPassword.Form.Inputs />
        <ResetPassword.Form.Spacing percentage={1} />
        <ResetPassword.Form.Button />
      </ResetPassword.Form>
    </ResetPassword>
  );
};

export default BasicResetPasswordContainer;
```

## Props

Extends all `KeyboardAwareScrollViewProps` from `react-native-keyboard-controller`:

| Prop                           | Type                   | Default | Description                      |
| ------------------------------ | ---------------------- | ------- | -------------------------------- |
| `children`                     | `ReactNode`            | -       | Child components to render       |
| `style`                        | `StyleProp<ViewStyle>` | -       | Container styling                |
| `contentContainerStyle`        | `StyleProp<ViewStyle>` | -       | Content container styling        |
| `showsVerticalScrollIndicator` | `boolean`              | `false` | Show scroll indicator            |
| `bottomOffset`                 | `number`               | `75`    | Keyboard bottom offset in pixels |

### Inherited Props

All props from `KeyboardAwareScrollViewProps` are supported:

- `keyboardShouldPersistTaps` - Keyboard tap behavior
- `bounces` - Scroll bouncing behavior
- `scrollEnabled` - Enable/disable scrolling
- `onScroll` - Scroll event handler
- And all other `KeyboardAwareScrollViewProps`

## Features

### Keyboard Awareness

Automatically adjusts content when keyboard appears:

```tsx
<ResetPassword
  bottomOffset={75} // Extra space below keyboard
  keyboardShouldPersistTaps="handled" // Allow taps while keyboard is open
>
  {/* Form content automatically scrolls above keyboard */}
</ResetPassword>
```

### Safe Area Support

Handles device notches and home indicators:

```tsx
// Automatically applies safe area padding:
// - paddingBottom: bottom safe area
// - paddingLeft: left safe area (landscape)
// - paddingRight: right safe area (landscape)
```

### Keyboard Toolbar

Includes keyboard toolbar for enhanced input experience:

```tsx
// Automatically includes:
// - Done button to dismiss keyboard
// - Navigation arrows for field switching
// - Consistent toolbar styling
```

## Sub-Components

### ResetPassword.Header

Header section containing title and description.

- **[ResetPassword.Header](/native-sdk/components/auth/reset-password/components/header)** - Complete header component
- **[ResetPassword.Header.Title](/native-sdk/components/auth/reset-password/components/header/title)** - Title component
- **[ResetPassword.Header.Description](/native-sdk/components/auth/reset-password/components/header/description)** - Description component

### ResetPassword.Form

Form section with validation and submission handling.

- **[ResetPassword.Form](/native-sdk/components/auth/reset-password/components/form)** - Complete form component
- **[ResetPassword.Form.Inputs](/native-sdk/components/auth/reset-password/components/form/inputs)** - Input fields
- **[ResetPassword.Form.Button](/native-sdk/components/auth/reset-password/components/form/reset-password-button)** - Submit button
- **[ResetPassword.Form.Spacing](/native-sdk/components/auth/reset-password/components/form/spacing)** - Layout spacing

## Default Styles

The container uses these default styles:

```tsx
const defaultStyles = {
  // Scroll view
  showsVerticalScrollIndicator: false,
  bottomOffset: 75,

  // Safe area padding (automatic)
  paddingBottom: bottom, // from useSafeAreaInsets()
  paddingLeft: left,
  paddingRight: right,

  // Content container
  contentContainerStyle: {
    flexGrow: 1,
    gap: theme.spacing(6),
    padding: theme.spacing(6),
  },
};
```

## Layout Structure

```tsx
<KeyboardAwareScrollView>
  {" "}
  {/* Main container */}
  <SafeAreaView>
    {" "}
    {/* Safe area handling */}
    <Content>
      {" "}
      {/* Your content */}
      <Header />
      <Form />
    </Content>
  </SafeAreaView>
  <KeyboardToolbar /> {/* Keyboard toolbar */}
</KeyboardAwareScrollView>
```

## Best Practices

1. **Content Organization**: Use proper spacing between sections
2. **Keyboard Handling**: Set appropriate `bottomOffset` for your content
3. **Safe Area**: Let the component handle safe area automatically
4. **Performance**: Use `keyboardShouldPersistTaps="handled"` for better UX
5. **Accessibility**: Ensure proper focus management in child components
