---
title: "useCmsDocument"
description: "A published CMS document by slug, in `options.locale` or else the runtime's\nlanguage. Waits while `slug` is empty; a new CMS locale reads it again."
---

# useCmsDocument

A published CMS document by slug, in `options.locale` or else the runtime's
language. Waits while `slug` is empty; a new CMS locale reads it again.

**Kind:** React hook  
**Package:** `@ovok/core`

### Import

```ts
import { useCmsDocument } from '@ovok/core';
```

### TypeScript signatures

```ts
<T extends object = OvokCmsDocument>(collection: string, slug: string | undefined, options?: OvokCmsOptions): OvokRequestState<T>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `collection` | `string` | — |
| `slug` | `string \| undefined` | — |
| `options` | `OvokCmsOptions` | — |

**Returns:** `OvokRequestState<T>`.

### Learn the workflow

Continue with [React](../../../react.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/hooks/cms-hooks.tsx#L23).