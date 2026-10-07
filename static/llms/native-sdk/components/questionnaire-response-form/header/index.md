# QuestionnaireHeader

The header components provide title display and progress tracking for questionnaire forms. These components work together to create informative headers that guide users through multi-page questionnaires with clear navigation context.

## Overview

The header component system consists of a main container and specialized sub-components for displaying questionnaire titles and progress information. Components accept host styling and view/text props; the integrating app supplies the accessibility semantics required by its experience.

## Components

- **[QuestionnaireHeader.Title](/native-sdk/components/questionnaire-response-form/header/title)** - Displays questionnaire title with customizable styling
- **[QuestionnaireHeader.Subtitle](/native-sdk/components/questionnaire-response-form/header/subtitle)** - Shows progress information and custom subtitle text

## Features

- **📋 Title Display**: Automatic questionnaire title rendering with fallback support
- **📊 Progress Tracking**: Real-time progress information for multi-page questionnaires
- **🎨 Customizable**: Full styling control with theme integration
- **Accessibility boundary**: Forward supported props and add heading semantics in
  the host app when the header is used as a navigational landmark
- **📱 Responsive**: Adapts to different screen sizes and orientations

## Quick Start

```tsx
import { QuestionnaireForm } from "@ovok/native";
import type { QuestionnaireFormProps } from "@ovok/native/questionnaire-response-form";

const questionnaire: QuestionnaireFormProps["questionnaire"] = {
  resourceType: "Questionnaire",
  status: "draft",
  title: "Basic Header",
  item: [],
};

const BasicHeader = () => {
  return (
    <QuestionnaireForm questionnaire={questionnaire}>
      <QuestionnaireForm.Header>
        <QuestionnaireForm.Header.Title />
        <QuestionnaireForm.Header.Subtitle prefix="Step" />
      </QuestionnaireForm.Header>
    </QuestionnaireForm>
  );
};
export default BasicHeader;
```

## Props

### QuestionnaireHeader

| Prop           | Type                   | Default     | Description                                                  |
| -------------- | ---------------------- | ----------- | ------------------------------------------------------------ |
| `style`        | `StyleProp<ViewStyle>` | `undefined` | Custom styles to override default header styling             |
| `children`     | `ReactNode`            | `undefined` | Child components (typically Title and Subtitle)              |
| `...viewProps` | `ViewProps`            | -           | All other React Native View props (testID, accessible, etc.) |

**Features:**

- Consistent header spacing and layout
- Theme integration with automatic styling
- Responsive design for different screen sizes
- Accessibility semantics are host-configured through the forwarded props

## Styling

### Theme Colors Used

The header components use the following theme values by default:

- `theme.colors.surface` - Header background color
- `theme.spacing()` - Consistent spacing throughout header components
