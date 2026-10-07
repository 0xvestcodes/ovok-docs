---
title: "createBackgroundSafeClientStorage"
description: "Creates a storage adapter without importing expo-secure-store at module load time."
---

# createBackgroundSafeClientStorage

Creates a storage adapter without importing expo-secure-store at module load time.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { createBackgroundSafeClientStorage } from '@ovok/native/background-sync';
```

### TypeScript signatures

```ts
({ secureStore, keyListKey, keychainService, keychainAccessible, }: BackgroundSafeStorageOptions): BackgroundSafeClientStorage
```

| Parameter | Type | Details |
| --- | --- | --- |
| `__0` | `BackgroundSafeStorageOptions` | — |

**Returns:** `BackgroundSafeClientStorage`.

### Learn the workflow

Continue with [Background Sync](../../../../guide/background-sync.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/background-sync/background-safe-storage.ts#L42).