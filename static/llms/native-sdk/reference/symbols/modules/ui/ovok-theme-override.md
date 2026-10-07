---
title: "OvokThemeOverride"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokThemeOverride

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { OvokThemeOverride } from '@ovok/native/ui';
```

### TypeScript shape

```ts
type OvokThemeOverride = Partial<Omit<OvokTheme, "colors" | "fonts">> & {
    colors?: Partial<OvokTheme["colors"]>;
    fonts?: Partial<OvokTheme["fonts"]>;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `spacing` | `(value: number) => number` | Optional. — |
| `borderRadius` | `(value: number) => number` | Optional. — |
| `fontFamily` | `string` | Optional. — |
| `colors` | `Partial<OvokTheme["colors"]>` | Optional. — |
| `fonts` | `Partial<OvokTheme["fonts"]>` | Optional. — |
### Learn the workflow

Continue with [Ui And Data](../../../../guide/ui-modules.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/ui/types.ts#L22).