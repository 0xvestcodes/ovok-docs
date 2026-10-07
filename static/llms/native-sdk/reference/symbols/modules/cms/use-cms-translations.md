---
title: "useCmsTranslations"
description: "Loads the CMS `translations` collection into the app's i18next instance:\nread in the i18next language unless `options.locale` is set, and added under\nits CMS locale (\"de\""
---

# useCmsTranslations

Loads the CMS `translations` collection into the app's i18next instance:
read in the i18next language unless `options.locale` is set, and added under
its CMS locale ("de", which a "de-DE" language still resolves through). The
app's own strings still win; the CMS replaces the SDK's built-in English.
Call it once, near the root; signed out, pass `tenantCode`.

**Kind:** React hook<br />
**Package:** `@ovok/native`

### Import

```ts
import { useCmsTranslations } from '@ovok/native/cms';
```

### TypeScript signatures

```ts
(options?: OvokCmsOptions): OvokRequestState<OvokTranslations>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `options` | `OvokCmsOptions` | — |

**Returns:** `OvokRequestState<OvokTranslations>`.

### Learn the workflow

Continue with [Cms](/native-sdk/guide/cms) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/cms/hooks/use-cms-translations.ts#L22).