---
title: "OvokVideoCallMailResponse"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types below document its published contract."
---

# OvokVideoCallMailResponse

No behavioral description is attached to this declaration. The public signature, parameter and return types below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { OvokVideoCallMailResponse } from '@ovok/core';
```

### TypeScript shape

```ts
type OvokVideoCallMailResponse = {
    appointmentId: string;
    emailRecipientsResult: {
        email: string;
        profileRef: string;
        isEmailSent: boolean;
    }[];
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `appointmentId` | `string` | — |
| `emailRecipientsResult` | `{ email: string; profileRef: string; isEmailSent: boolean; }[]` | — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.
