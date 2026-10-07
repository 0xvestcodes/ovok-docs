---
title: "OvokUiSlots"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokUiSlots

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { OvokUiSlots } from '@ovok/native/ui';
```

### TypeScript shape

```ts
interface OvokUiSlots {
    Button: React.ComponentType<React.ComponentProps<typeof PaperButton>>;
    Card: React.ComponentType<React.ComponentProps<typeof PaperCard>>;
    Text: React.ComponentType<React.ComponentProps<typeof PaperText>>;
    Switch: React.ComponentType<React.ComponentProps<typeof PaperSwitch>>;
    TextInput: React.ComponentType<React.ComponentProps<typeof PaperTextInput>>;
    ActivityIndicator: React.ComponentType<React.ComponentProps<typeof PaperActivityIndicator>>;
    UrineAnalyteRow: React.ComponentType<UrineAnalyteRowProps>;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `Button` | `React.ComponentType<React.ComponentProps<typeof PaperButton>>` | — |
| `Card` | `React.ComponentType<React.ComponentProps<typeof PaperCard>>` | — |
| `Text` | `React.ComponentType<React.ComponentProps<typeof PaperText>>` | — |
| `Switch` | `React.ComponentType<React.ComponentProps<typeof PaperSwitch>>` | — |
| `TextInput` | `React.ComponentType<React.ComponentProps<typeof PaperTextInput>>` | — |
| `ActivityIndicator` | `React.ComponentType<React.ComponentProps<typeof PaperActivityIndicator>>` | — |
| `UrineAnalyteRow` | `React.ComponentType<UrineAnalyteRowProps>` | — |
### Learn the workflow

Continue with [Ui And Data](../../../../guide/ui-modules.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/ui/types.ts#L37).