---
title: "PatientSharingShare"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# PatientSharingShare

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { PatientSharingShare } from '@ovok/core';
```

### TypeScript shape

```ts
type PatientSharingShare = {
    consentId: string;
    sharer: PatientSharingParty;
    recipient: PatientSharingParty;
    codes: string[];
    startedAt: string | null;
    endsAt: string | null;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `consentId` | `string` | — |
| `sharer` | `PatientSharingParty` | — |
| `recipient` | `PatientSharingParty` | — |
| `codes` | `string[]` | — |
| `startedAt` | `string \| null` | — |
| `endsAt` | `string \| null` | — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/patient-sharing/types.ts#L7).