---
title: "ObservationsToMeasurementsOptions"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# ObservationsToMeasurementsOptions

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface  
**Package:** `@ovok/core`

### Import

```ts
import { ObservationsToMeasurementsOptions } from '@ovok/core';
```

### TypeScript shape

```ts
interface ObservationsToMeasurementsOptions {
    groupBy?: ObservationGrouping;
    timeToleranceMs?: number;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `groupBy` | `ObservationGrouping` | Optional. How related Observation resources should be reconstructed into measurements. |
| `timeToleranceMs` | `number` | Optional. Maximum timestamp difference used by the time-based fallback. |
### Learn the workflow

Continue with [Fhir And Observations](../../../../fhir-and-observations.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/observation/methods/observationsToMeasurements.ts#L64).