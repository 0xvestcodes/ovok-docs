---
title: "OvokPatientLatestObservationsQuery"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokPatientLatestObservationsQuery

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { OvokPatientLatestObservationsQuery } from '@ovok/core';
```

### TypeScript shape

```ts
type OvokPatientLatestObservationsQuery = {
    patient?: string;
    max?: number;
    code?: string | string[];
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `patient` | `string` | Optional. — |
| `max` | `number` | Optional. — |
| `code` | `string \| string[]` | Optional. — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/patient/types.ts#L65).