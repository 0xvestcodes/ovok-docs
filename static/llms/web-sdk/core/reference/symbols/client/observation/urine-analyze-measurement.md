---
title: "UrineAnalyzeMeasurement"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# UrineAnalyzeMeasurement

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { UrineAnalyzeMeasurement } from '@ovok/core';
```

### TypeScript shape

```ts
type UrineAnalyzeMeasurement = Measurement & {
    measurementTypeKey: MeasurementTypeKey.urineAnalysis | MeasurementTypeKey.uricAcid;
    uro?: number;
    bil?: number;
    ket?: number;
    glu?: number;
    pro?: number;
    ph?: number;
    bld?: number;
    nit?: number;
    leu?: number;
    sg?: number;
    vc?: number;
    mal?: number;
    cr?: number;
    uca?: number;
    urineValues: UrineAnalysisValue[];
    recordedAt?: Date;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `measurementTypeKey` | `MeasurementTypeKey` | — |
| `id` | `string` | Optional. — |
| `device` | `Reference` | Optional. — |
| `recordedAt` | `Date` | Optional. Time at which the analyzer recorded the strip. |
| `uro` | `number` | Optional. — |
| `bil` | `number` | Optional. — |
| `ket` | `number` | Optional. — |
| `glu` | `number` | Optional. — |
| `pro` | `number` | Optional. — |
| `ph` | `number` | Optional. — |
| `bld` | `number` | Optional. — |
| `nit` | `number` | Optional. — |
| `leu` | `number` | Optional. — |
| `sg` | `number` | Optional. — |
| `vc` | `number` | Optional. — |
| `mal` | `number` | Optional. — |
| `cr` | `number` | Optional. — |
| `uca` | `number` | Optional. — |
| `urineValues` | `UrineAnalysisValue[]` | — |
### Learn the workflow

Continue with [Fhir And Observations](../../../../fhir-and-observations.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/observation/types/measurement/UrineAnalyzeMeasurement.ts#L7).