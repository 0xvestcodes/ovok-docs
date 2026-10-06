---
title: "SpirometryMeasurement"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SpirometryMeasurement

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SpirometryMeasurement } from '@ovok/core';
```

### TypeScript shape

```ts
type SpirometryMeasurement = Measurement & {
    fvc?: string;
    fev1?: string;
    "fev0.5"?: string;
    "fev1/fvc"?: string;
    pef?: string;
    fef25?: string;
    fef50?: string;
    fef75?: string;
    fef2575?: string;
    spirometryValues: SpirometerValue[];
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `measurementTypeKey` | `MeasurementTypeKey` | — |
| `id` | `string` | Optional. — |
| `device` | `Reference` | Optional. — |
| `recordedAt` | `Date` | Optional. — |
| `fvc` | `string` | Optional. — |
| `fev1` | `string` | Optional. — |
| `fev0.5` | `string` | Optional. — |
| `fev1/fvc` | `string` | Optional. — |
| `pef` | `string` | Optional. — |
| `fef25` | `string` | Optional. — |
| `fef50` | `string` | Optional. — |
| `fef75` | `string` | Optional. — |
| `fef2575` | `string` | Optional. — |
| `spirometryValues` | `SpirometerValue[]` | — |
### Learn the workflow

Continue with [Fhir And Observations](../../../../fhir-and-observations.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/observation/types/measurement/SpirometryMeasurement.ts#L5).