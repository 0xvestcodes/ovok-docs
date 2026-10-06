---
title: "PatientSharingShares"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# PatientSharingShares

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { PatientSharingShares } from '@ovok/core';
```

### TypeScript shape

```ts
type PatientSharingShares = {
    outgoing: PatientSharingShare[];
    incoming: PatientSharingShare[];
    practitioners: PatientSharingPractitionerShare[];
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `outgoing` | `PatientSharingShare[]` | — |
| `incoming` | `PatientSharingShare[]` | — |
| `practitioners` | `PatientSharingPractitionerShare[]` | — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/patient-sharing/types.ts#L32).