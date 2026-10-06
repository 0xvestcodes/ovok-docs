---
title: "SlimCreateDevice"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SlimCreateDevice

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SlimCreateDevice } from '@ovok/core';
```

### TypeScript shape

```ts
type SlimCreateDevice = {
    name: string;
    thingsboardId?: string;
    organizationId?: string;
    locationId?: string;
    patientId?: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `name` | `string` | — |
| `thingsboardId` | `string` | Optional. — |
| `organizationId` | `string` | Optional. — |
| `locationId` | `string` | Optional. — |
| `patientId` | `string` | Optional. — |
### Learn the workflow

Continue with [Slim Apis](../../../../slim-apis.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/slim/types.ts#L127).