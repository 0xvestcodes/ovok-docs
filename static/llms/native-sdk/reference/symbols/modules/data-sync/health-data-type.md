---
title: "HealthDataType"
description: "Health data that is not represented by a core measurement service."
---

# HealthDataType

Health data that is not represented by a core measurement service.

**Kind:** Enum  
**Package:** `@ovok/native`

### Import

```ts
import { HealthDataType } from '@ovok/native/data-sync';
```

### TypeScript shape

```ts
enum HealthDataType {
    height = "height",
    bodyFatPercentage = "body-fat-percentage",
    bodyMassIndex = "body-mass-index",
    leanBodyMass = "lean-body-mass",
    distance = "distance",
    activeEnergy = "active-energy",
    flightsClimbed = "flights-climbed",
    exerciseMinutes = "exercise-minutes",
    heartRateSummary = "heart-rate-summary",
    sleep = "sleep",
    workout = "workout"
}
```

This is a type-level export; it has no call parameters.

### Learn the workflow

Continue with [Health Data](../../../../health-data.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/data-sync/types/health-sync-keys.ts#L9).