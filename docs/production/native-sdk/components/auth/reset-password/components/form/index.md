# ResetPassword.Form

Form container component that handles password reset validation, submission, and state management using Formik and Yup.

## Usage

### Default Form

```tsx
import { ResetPassword } from "@ovok/native";

const DefaultForm = () => {
  return (
    <ResetPassword.Form>
      <ResetPassword.Form.Inputs />
      <ResetPassword.Form.Spacing percentage={1} />
      <ResetPassword.Form.Button />
    </ResetPassword.Form>
  );
};

export default DefaultForm;
```

## Props

| Prop        | Type                                      | Default | Description                         |
| ----------- | ----------------------------------------- | ------- | ----------------------------------- |
| `children`  | `ReactNode`                               | -       | Form content (Inputs, Button, etc.) |
| `onSuccess` | `(response: { message: string }) => void` | -       | Called when reset succeeds          |
| `onError`   | `(error: Error) => void`                  | -       | Called when reset fails             |
| `onSubmit`  | `(values, helpers) => Promise<void>`      | -       | Custom form submission handler      |

### Form Values Type

```tsx
type ResetPasswordFormValues = {
  email: string; // User's email address
  type: "Patient" | "Practitioner"; // Account type selection
  submit: string; // Form submission error field
};
```

## Sub-Components

### ResetPassword.Form.Inputs

Input fields for email and account type selection.

- **Email Field**: Text input with email validation
- **Account Type**: Dropdown selector for Patient/Practitioner
- **[Documentation](/native-sdk/components/auth/reset-password/components/form/inputs)**: Complete Inputs component guide

### ResetPassword.Form.Button

Submit button with loading states and error display.

- **Loading States**: Shows spinner during submission
- **Error Display**: Shows validation and submission errors
- **[Documentation](/native-sdk/components/auth/reset-password/components/form/reset-password-button)**: Complete Button component guide

### ResetPassword.Form.Spacing

Flexible spacing component for form layout.

- **Flexible Growth**: Expands to fill available space
- **Layout Helper**: Pushes button to bottom of container
- **[Documentation](/native-sdk/components/auth/reset-password/components/form/spacing)**: Complete Spacing component guide
