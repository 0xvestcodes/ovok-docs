---
title: "OvokClient.observationsToMeasurements"
description: "Converts FHIR observations back into SDK measurements without patient/app assumptions."
---

# OvokClient.observationsToMeasurements

Converts FHIR observations back into SDK measurements without patient/app assumptions.

**Kind:** Class method  
**Package:** `@ovok/core`

### Import

```ts
import { OvokClient } from '@ovok/core';
```

### TypeScript signatures

```ts
observationsToMeasurements(observations: readonly Observation[], types: T, options?: ObservationsToMeasurementsOptions): Array<Extract<SupportedMeasurement, { measurementTypeKey: T[number]; }>>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `observations` | `readonly Observation[]` | — |
| `types` | `T` | — |
| `options` | `ObservationsToMeasurementsOptions` | — |

**Returns:** `Array<Extract<SupportedMeasurement, { measurementTypeKey: T[number]; }>>`.

### Class

This method is available on [`OvokClient`](./ovok-client.mdx).
### Learn the workflow

Continue with [Client Configuration](../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/observation/methods/observationsToMeasurements.ts#L642).