---
title: "GetLatestObservationsByCodeParams"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# GetLatestObservationsByCodeParams

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { GetLatestObservationsByCodeParams } from '@ovok/core';
```

### TypeScript shape

```ts
type GetLatestObservationsByCodeParams = {
    codes: string[];
    date?: string;
} & ({
    me: true;
} | {
    me: false;
    patientId: string;
});
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `codes` | `string[]` | — |
| `date` | `string` | Optional. — |
| `me` | `true` | — |
### Learn the workflow

Continue with [Fhir And Observations](../../../../fhir-and-observations.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/observation/types/GetLatestObservationsByCodeParams.ts#L1).