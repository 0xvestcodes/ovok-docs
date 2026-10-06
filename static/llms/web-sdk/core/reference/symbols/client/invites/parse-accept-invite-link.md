---
title: "parseAcceptInviteLink"
description: "Reads an invite link without making a request; callers should remove its code from browser history."
---

# parseAcceptInviteLink

Reads an invite link without making a request; callers should remove its code from browser history.

**Kind:** Function  
**Package:** `@ovok/core`

### Import

```ts
import { parseAcceptInviteLink } from '@ovok/core';
```

### TypeScript signatures

```ts
(url: string | URL): AcceptInviteBody | null
```

| Parameter | Type | Details |
| --- | --- | --- |
| `url` | `string \| URL` | — |

**Returns:** `AcceptInviteBody | null`.

### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/invites/parse-accept-invite-link.ts#L4).