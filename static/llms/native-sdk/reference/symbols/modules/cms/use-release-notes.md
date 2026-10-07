---
title: "useReleaseNotes"
description: "Newest first unless `sort` says otherwise. Needs a session."
---

# useReleaseNotes

Newest first unless `sort` says otherwise. Needs a session.

**Kind:** React hook<br />
**Package:** `@ovok/native`

### Import

```ts
import { useReleaseNotes } from '@ovok/native/cms';
```

### TypeScript signatures

```ts
(options?: OvokCmsListOptions): OvokRequestState<OvokCmsPage>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `options` | `OvokCmsListOptions` | — |

**Returns:** `OvokRequestState<OvokCmsPage>`.

### Learn the workflow

Continue with [Cms](/native-sdk/guide/cms) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/cms/hooks/use-cms-content.ts#L50).