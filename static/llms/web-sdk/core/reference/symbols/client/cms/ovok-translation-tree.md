---
title: "OvokTranslationTree"
description: "Translation keys, nested at their dots, down to the text in one locale."
---

# OvokTranslationTree

Translation keys, nested at their dots, down to the text in one locale.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { OvokTranslationTree } from '@ovok/core';
```

### TypeScript shape

```ts
type OvokTranslationTree = {
    [key: string]: string | OvokTranslationTree;
};
```

This is a type-level export; it has no call parameters.

### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/cms/types.ts#L62).