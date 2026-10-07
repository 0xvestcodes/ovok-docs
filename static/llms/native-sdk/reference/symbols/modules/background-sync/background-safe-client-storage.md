---
title: "BackgroundSafeClientStorage"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# BackgroundSafeClientStorage

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { BackgroundSafeClientStorage } from '@ovok/native/background-sync';
```

### TypeScript shape

```ts
interface BackgroundSafeClientStorage {
    getItem: (key: string) => Promise<string | null>;
    setItem: (key: string, value: string) => Promise<void>;
    removeItem: (key: string) => Promise<void>;
    clear: () => Promise<void>;
    reload: () => Promise<void>;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `getItem` | `(key: string): Promise<string \| null>` | — |
| `setItem` | `(key: string, value: string): Promise<void>` | — |
| `removeItem` | `(key: string): Promise<void>` | — |
| `clear` | `(): Promise<void>` | — |
| `reload` | `(): Promise<void>` | Re-reads the key index after the device has completed first unlock. |
### Learn the workflow

Continue with [Background Sync](../../../../guide/background-sync.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/background-sync/background-safe-storage.ts#L31).