---
title: "AIFhirPlan"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# AIFhirPlan

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface  
**Package:** `@ovok/core`

### Import

```ts
import { AIFhirPlan } from '@ovok/core';
```

### TypeScript shape

```ts
interface AIFhirPlan {
    child?: AIFhirPlan;
    requests: AIFhirPlanRequest[];
    visibleResults?: string[];
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `child` | `AIFhirPlan` | Optional. — |
| `requests` | `AIFhirPlanRequest[]` | — |
| `visibleResults` | `string[]` | Optional. — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/ai-fhir/types/AIFhirPlan.ts#L3).