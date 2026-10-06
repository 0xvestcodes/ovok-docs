---
title: "listReleaseNotes"
description: "Release notes, newest first unless `sort` says otherwise. Needs a session."
---

# listReleaseNotes

Release notes, newest first unless `sort` says otherwise. Needs a session.

**Kind:** Function  
**Package:** `@ovok/core`

### Import

```ts
import { listReleaseNotes } from '@ovok/core';
```

### TypeScript signatures

```ts
(options?: OvokCmsListOptions): Promise<OvokCmsPage>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `options` | `OvokCmsListOptions` | — |

**Returns:** `Promise<OvokCmsPage>`.

### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/cms/methods.ts#L87).