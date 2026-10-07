---
title: "FlowFrame"
description: "Layout primitive for host-owned, multi-step flows. It does not navigate or save data."
---

# FlowFrame

Layout primitive for host-owned, multi-step flows. It does not navigate or save data.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { FlowFrame } from '@ovok/native/ui';
```

### TypeScript signatures

```ts
({ children, title, header, footer, onBack, backLabel, currentStep, totalSteps, progressAccessibilityLabel, safeAreaEdges, keyboardBehavior, keyboardVerticalOffset, contentStyle, handleAndroidBack, style, testID, theme: themeOverride, slots, ...viewProps }: FlowFrameProps): React.JSX.Element
```

| Parameter | Type | Details |
| --- | --- | --- |
| `__0` | `FlowFrameProps` | — |

**Returns:** `React.JSX.Element`.

### Learn the workflow

Continue with [Ui And Data](../../../../guide/ui-modules.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/ui/components/flow-frame.tsx#L38).