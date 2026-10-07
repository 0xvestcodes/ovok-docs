---
title: "BackgroundSafeSecureStore"
description: "A small storage adapter for values needed by a background relaunch.\n\nThe SDK deliberately does not own authentication or choose an app key. The host\nsupplies a SecureStor"
---

# BackgroundSafeSecureStore

A small storage adapter for values needed by a background relaunch.

The SDK deliberately does not own authentication or choose an app key. The host
supplies a SecureStore-compatible implementation and may use this adapter for a
session token, refresh token, or any other background-safe value.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { BackgroundSafeSecureStore } from '@ovok/native/background-sync';
```

### TypeScript shape

```ts
interface BackgroundSafeSecureStore {
    getItemAsync: (key: string, options?: Record<string, unknown>) => Promise<string | null>;
    setItemAsync: (key: string, value: string, options?: Record<string, unknown>) => Promise<void>;
    deleteItemAsync?: (key: string, options?: Record<string, unknown>) => Promise<void>;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `getItemAsync` | `(key: string, options?: Record<string, unknown>): Promise<string \| null>` | — |
| `setItemAsync` | `(key: string, value: string, options?: Record<string, unknown>): Promise<void>` | — |
| `deleteItemAsync` | `(key: string, options?: Record<string, unknown>) => Promise<void>` | Optional. — |
### Learn the workflow

Continue with [Background Sync](../../../../guide/background-sync.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/background-sync/background-safe-storage.ts#L10).