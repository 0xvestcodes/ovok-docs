---
title: "SignalsRawAlertsPage"
description: "Newest first. A page can be shorter than `limit`, even empty, and still have a next one: alerts\nof residents the caller can't read are left out. Page until `nextCursor` i"
---

# SignalsRawAlertsPage

Newest first. A page can be shorter than `limit`, even empty, and still have a next one: alerts
of residents the caller can't read are left out. Page until `nextCursor` is null.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SignalsRawAlertsPage } from '@ovok/core';
```

### TypeScript shape

```ts
type SignalsRawAlertsPage = {
    items: SignalsRawAlert[];
    nextCursor: string | null;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `items` | `SignalsRawAlert[]` | — |
| `nextCursor` | `string \| null` | — |
### Learn the workflow

Continue with [Signals](../../../../signals.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/signals/types.ts#L130).