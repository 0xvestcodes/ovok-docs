# ResetPassword.Form.Spacing

Flexible spacing component that creates layout space between form elements and pushes the submit button to the bottom of the container.

## Usage

### Default Spacing

```tsx
import { ResetPassword } from "@ovok/native";
import React from "react";

const DefaultSpacing = () => {
  return (
    <ResetPassword.Form>
      <ResetPassword.Form.Inputs />
      <ResetPassword.Form.Spacing percentage={1} />
      <ResetPassword.Form.Button />
    </ResetPassword.Form>
  );
};

export default DefaultSpacing;
```

## Props

This is the shared `Spacing` component. It accepts the normal `ViewProps` plus one
required `percentage` value, applied directly as the container View's `flex` value.

| Prop     | Type                   | Default       | Description            |
| -------- | ---------------------- | ------------- | ---------------------- |
| `percentage` | `number` | required | Direct `flex` value |
| `style`  | `StyleProp<ViewStyle>` | `undefined` | Custom spacing styling |
| `testID` | `string`               | -             | Test identifier        |
