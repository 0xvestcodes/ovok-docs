---
title: "HeartRateVariabilityMeasurement"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types below document its published contract."
---

# HeartRateVariabilityMeasurement

No behavioral description is attached to this declaration. The public signature, parameter and return types below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { HeartRateVariabilityMeasurement } from '@ovok/core';
```

### TypeScript shape

```ts
type HeartRateVariabilityMeasurement = Measurement & {
    measurementTypeKey: MeasurementTypeKey.heartRateVariability;
    heartRateVariability?: number;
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
| `heartRateVariability` | `number` | Optional. — |
### Learn the workflow

Continue with [Fhir And Observations](../../../../fhir-and-observations.mdx) for the workflow context and examples.
