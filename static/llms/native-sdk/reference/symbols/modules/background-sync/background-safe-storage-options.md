---
title: "BackgroundSafeStorageOptions"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# BackgroundSafeStorageOptions

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { BackgroundSafeStorageOptions } from '@ovok/native/background-sync';
```

### TypeScript shape

```ts
interface BackgroundSafeStorageOptions {
    secureStore: BackgroundSafeSecureStore;
    keyListKey?: string;
    keychainService?: string;
    keychainAccessible?: number;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `secureStore` | `BackgroundSafeSecureStore` | — |
| `keyListKey` | `string` | Optional. Used only for the adapter's internal key index; no application identity is assumed. |
| `keychainService` | `string` | Optional. — |
| `keychainAccessible` | `number` | Optional. Expo SecureStore.AFTER_FIRST_UNLOCK is numeric; pass that host constant when available. |
### Learn the workflow

Continue with [Background Sync](../../../../guide/background-sync.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/background-sync/background-safe-storage.ts#L20).