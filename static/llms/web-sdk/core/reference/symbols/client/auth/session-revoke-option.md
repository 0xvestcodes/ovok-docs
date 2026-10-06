---
title: "SessionRevokeOption"
description: "Session selector accepted by the session revocation endpoint."
---

# SessionRevokeOption

Session selector accepted by the session revocation endpoint.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SessionRevokeOption } from '@ovok/core';
```

### TypeScript shape

```ts
type SessionRevokeOption = "current" | "other" | "all" | (string & {});
```

This is a type-level export; it has no call parameters.

### Learn the workflow

Continue with [Authentication](../../../../authentication.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/auth/types/Session.ts#L10).