---
title: "SlimCreatePatient"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SlimCreatePatient

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SlimCreatePatient } from '@ovok/core';
```

### TypeScript shape

```ts
type SlimCreatePatient = {
    name: SlimHumanName[];
    gender?: "male" | "female" | "other" | "unknown";
    birthDate?: string;
    deviceId?: string | null;
    organizationId?: string;
    locationId?: string;
    admissionDate?: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `name` | `SlimHumanName[]` | — |
| `gender` | `"male" \| "female" \| "other" \| "unknown"` | Optional. — |
| `birthDate` | `string` | Optional. — |
| `deviceId` | `string \| null` | Optional. — |
| `organizationId` | `string` | Optional. — |
| `locationId` | `string` | Optional. — |
| `admissionDate` | `string` | Optional. — |
### Learn the workflow

Continue with [Slim Apis](../../../../slim-apis.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/slim/types.ts#L68).