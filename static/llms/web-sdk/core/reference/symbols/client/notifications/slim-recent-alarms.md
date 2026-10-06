---
title: "SlimRecentAlarms"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SlimRecentAlarms

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SlimRecentAlarms } from '@ovok/core';
```

### TypeScript shape

```ts
See the public members table below for the complete SDK-owned shape.
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `recent` | `Array<Omit<SlimAlarm, "noteCount"> & { noteCount: null; }>` | — |
| `total` | `number` | — |
| `warm` | `false` | — |
| `source` | `FHIR type supplied by the client configuration` | — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/notifications/types.ts#L62).