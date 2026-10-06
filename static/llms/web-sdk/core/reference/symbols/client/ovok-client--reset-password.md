---
title: "OvokClient.resetPassword"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokClient.resetPassword

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Class method  
**Package:** `@ovok/core`

### Import

```ts
import { OvokClient } from '@ovok/core';
```

### TypeScript signatures

```ts
resetPassword(body: ResetPasswordBody): Promise<OperationOutcome>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `body` | `ResetPasswordBody` | Reset password request body containing email |

**Returns:** `Promise<OperationOutcome>`.

### Class

This method is available on [`OvokClient`](./ovok-client.mdx).
### Learn the workflow

Continue with [Client Configuration](../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/auth/methods/resetPassword.ts#L15).
### Additional notes

**Throws:** Reset password error response