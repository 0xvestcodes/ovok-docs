---
title: "SignalsAcknowledgedActor"
description: "The person who acknowledged an alert."
---

# SignalsAcknowledgedActor

The person who acknowledged an alert.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SignalsAcknowledgedActor } from '@ovok/core';
```

### TypeScript shape

```ts
type SignalsAcknowledgedActor = {
    reference: string;
    display: string | null;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `reference` | `string` | A FHIR reference, e.g. `Practitioner/<id>`. |
| `display` | `string \| null` | — |
### Learn the workflow

Continue with [Signals](../../../../signals.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/signals/types.ts#L60).