---
title: "OvokPatientDashboardQuery"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types below document its published contract."
---

# OvokPatientDashboardQuery

No behavioral description is attached to this declaration. The public signature, parameter and return types below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { OvokPatientDashboardQuery } from '@ovok/core';
```

### TypeScript shape

```ts
type OvokPatientDashboardQuery = {
    latestObservations?: OvokPatientLatestObservationsQuery;
    measurementHistory?: OvokPatientResourceQuery;
    carePlans?: OvokPatientResourceQuery;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `latestObservations` | `OvokPatientLatestObservationsQuery` | Optional. — |
| `measurementHistory` | `OvokPatientResourceQuery` | Optional. — |
| `carePlans` | `OvokPatientResourceQuery` | Optional. — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.
