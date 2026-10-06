---
title: "useCmsDocuments"
description: "A page of a CMS collection, in `options.locale` or else the runtime's language."
---

# useCmsDocuments

A page of a CMS collection, in `options.locale` or else the runtime's language.

**Kind:** React hook  
**Package:** `@ovok/core`

### Import

```ts
import { useCmsDocuments } from '@ovok/core';
```

### TypeScript signatures

```ts
<T extends object = OvokCmsDocument>(collection: string, options?: OvokCmsListOptions): OvokRequestState<OvokCmsPage<T>>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `collection` | `string` | — |
| `options` | `OvokCmsListOptions` | — |

**Returns:** `OvokRequestState<OvokCmsPage<T>>`.

### Learn the workflow

Continue with [React](../../../react.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/hooks/cms-hooks.tsx#L41).