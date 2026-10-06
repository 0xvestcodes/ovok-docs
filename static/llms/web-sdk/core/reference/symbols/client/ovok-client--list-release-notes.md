---
title: "OvokClient.listReleaseNotes"
description: "Release notes, newest first unless `sort` says otherwise. Needs a session."
---

# OvokClient.listReleaseNotes

Release notes, newest first unless `sort` says otherwise. Needs a session.

**Kind:** Class method  
**Package:** `@ovok/core`

### Import

```ts
import { OvokClient } from '@ovok/core';
```

### TypeScript signatures

```ts
listReleaseNotes(options?: OvokCmsListOptions): Promise<OvokCmsPage>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `options` | `OvokCmsListOptions` | — |

**Returns:** `Promise<OvokCmsPage>`.

### Class

This method is available on [`OvokClient`](./ovok-client.mdx).
### Learn the workflow

Continue with [Client Configuration](../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/cms/methods.ts#L87).