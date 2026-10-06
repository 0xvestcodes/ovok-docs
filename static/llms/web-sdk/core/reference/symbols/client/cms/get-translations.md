---
title: "getTranslations"
description: "The `translations` collection as one tree: a group per document slug, and\neach of its `strings` rows' `value` at its `key`, nested at the dots. Rows\nwithout a text, and r"
---

# getTranslations

The `translations` collection as one tree: a group per document slug, and
each of its `strings` rows' `value` at its `key`, nested at the dots. Rows
without a text, and rows whose path is taken, are left out. Readable before
sign-in with a tenant code. Nothing is kept on the device: on native the
client's storage is SecureStore, read whole at every launch.

**Kind:** Function  
**Package:** `@ovok/core`

### Import

```ts
import { getTranslations } from '@ovok/core';
```

### TypeScript signatures

```ts
(options?: OvokCmsOptions): Promise<OvokTranslations>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `options` | `OvokCmsOptions` | — |

**Returns:** `Promise<OvokTranslations>`.

### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/cms/methods.ts#L154).