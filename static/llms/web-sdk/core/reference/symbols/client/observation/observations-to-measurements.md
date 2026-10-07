---
title: "observationsToMeasurements"
description: "Converts FHIR observations back into SDK measurements without patient/app assumptions."
---

# observationsToMeasurements

Converts FHIR observations back into SDK measurements without patient/app assumptions.

**Kind:** Function  
**Package:** `@ovok/core`

### Import

```ts
import { observationsToMeasurements } from '@ovok/core';
```

### TypeScript signatures

```ts
<T extends readonly SupportedType[]>(observations: readonly Observation[], types: T, options?: ObservationsToMeasurementsOptions): Array<Extract<SupportedMeasurement, { measurementTypeKey: T[number]; }>>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `observations` | `readonly Observation[]` | — |
| `types` | `T` | — |
| `options` | `ObservationsToMeasurementsOptions` | — |

**Returns:** `Array<Extract<SupportedMeasurement, { measurementTypeKey: T[number]; }>>`.

### Learn the workflow

Continue with [Fhir And Observations](../../../../fhir-and-observations.mdx) for the workflow context and examples.
