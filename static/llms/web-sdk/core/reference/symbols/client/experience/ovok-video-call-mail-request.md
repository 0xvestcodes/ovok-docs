---
title: "OvokVideoCallMailRequest"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokVideoCallMailRequest

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { OvokVideoCallMailRequest } from '@ovok/core';
```

### TypeScript shape

```ts
type OvokVideoCallMailRequest = {
    appointmentId: string;
    emailRecipients: {
        email: string;
        profileRef: string;
    }[];
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `appointmentId` | `string` | — |
| `emailRecipients` | `{ email: string; profileRef: string; }[]` | — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/experience/types.ts#L151).