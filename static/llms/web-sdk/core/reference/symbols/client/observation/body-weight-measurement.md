---
title: "BodyWeightMeasurement"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# BodyWeightMeasurement

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { BodyWeightMeasurement } from '@ovok/core';
```

### TypeScript shape

```ts
type BodyWeightMeasurement = Measurement & {
    measurementTypeKey: MeasurementTypeKey.bodyWeight;
    bodyWeight?: number;
    timestamp?: number;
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
| `bodyWeight` | `number` | Optional. — |
| `timestamp` | `number` | Optional. — |
### Learn the workflow

Continue with [Fhir And Observations](../../../../fhir-and-observations.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/observation/types/measurement/BodyWeightMeasurmement.ts#L5).