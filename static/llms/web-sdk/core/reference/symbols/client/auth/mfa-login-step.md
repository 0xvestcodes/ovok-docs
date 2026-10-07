---
title: "MfaLoginStep"
description: "The second step returned when password login requires MFA verification."
---

# MfaLoginStep

The second step returned when password login requires MFA verification.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { MfaLoginStep } from '@ovok/core';
```

### TypeScript shape

```ts
type MfaLoginStep = {
    nextStep: "mfa";
    verify: (code: string) => Promise<AuthResponse>;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `nextStep` | `"mfa"` | — |
| `verify` | `(code: string): Promise<AuthResponse>` | — |
### Learn the workflow

Continue with [Authentication](../../../../authentication.mdx) for the workflow context and examples.
