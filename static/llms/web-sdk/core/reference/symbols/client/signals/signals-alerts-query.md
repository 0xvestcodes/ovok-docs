---
title: "SignalsAlertsQuery"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SignalsAlertsQuery

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SignalsAlertsQuery } from '@ovok/core';
```

### TypeScript shape

```ts
type SignalsAlertsQuery = {
    status?: SignalsAlertStatus;
    since?: string;
    acknowledged?: boolean;
    codes?: readonly string[];
    limit?: number;
    cursor?: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `status` | `SignalsAlertStatus` | Optional. — |
| `since` | `string` | Optional. — |
| `acknowledged` | `boolean` | Optional. — |
| `codes` | `readonly string[]` | Optional. — |
| `limit` | `number` | Optional. — |
| `cursor` | `string` | Optional. — |
### Learn the workflow

Continue with [Signals](../../../../signals.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/signals/types.ts#L42).