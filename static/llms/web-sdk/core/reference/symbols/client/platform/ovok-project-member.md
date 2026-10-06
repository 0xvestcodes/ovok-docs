---
title: "OvokProjectMember"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokProjectMember

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { OvokProjectMember } from '@ovok/core';
```

### TypeScript shape

```ts
type OvokProjectMember = {
    membershipId: string;
    userId?: string;
    profile?: OvokProjectMemberReference;
    accessPolicy?: OvokProjectMemberReference;
    admin?: boolean;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `membershipId` | `string` | — |
| `userId` | `string` | Optional. — |
| `profile` | `OvokProjectMemberReference` | Optional. — |
| `accessPolicy` | `OvokProjectMemberReference` | Optional. — |
| `admin` | `boolean` | Optional. — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/platform/types.ts#L39).