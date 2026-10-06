---
title: "toCmsLocale"
description: "The CMS locale for an app language: \"de-DE\" and \"de_CH\" read \"de\"; a\nlanguage the CMS doesn't carry reads its default, \"en\"."
---

# toCmsLocale

The CMS locale for an app language: "de-DE" and "de_CH" read "de"; a
language the CMS doesn't carry reads its default, "en".

**Kind:** Function  
**Package:** `@ovok/core`

### Import

```ts
import { toCmsLocale } from '@ovok/core';
```

### TypeScript signatures

```ts
(language?: string | null): OvokCmsLocale
```

| Parameter | Type | Details |
| --- | --- | --- |
| `language` | `string \| null` | — |

**Returns:** `OvokCmsLocale`.

### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/cms/locale.ts#L12).