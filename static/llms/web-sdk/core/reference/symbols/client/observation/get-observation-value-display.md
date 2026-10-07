---
title: "getObservationValueDisplay"
description: "Retrieves the value from a FHIR Observation resource.\nChecks for valueQuantity, valueString, and other value fields."
---

# getObservationValueDisplay

Retrieves the value from a FHIR Observation resource.
Checks for valueQuantity, valueString, and other value fields.

**Kind:** Function  
**Package:** `@ovok/core`

### Import

```ts
import { getObservationValueDisplay } from '@ovok/core';
```

### TypeScript signatures

```ts
(observation: Observation): { field: Field; value: Value; } | null
```

| Parameter | Type | Details |
| --- | --- | --- |
| `observation` | `Observation` | The FHIR Observation resource. |

**Returns:** `{ field: Field; value: Value; } | null`.

### Learn the workflow

Continue with [Fhir And Observations](../../../../fhir-and-observations.mdx) for the workflow context and examples.
