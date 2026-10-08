---
title: "useBackgroundSync"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# useBackgroundSync

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** React hook<br />
**Package:** `@ovok/native`

### Import

```ts
import { useBackgroundSync } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
({ enabled: initialEnabled, canEnable, onEnabledChange, }?: UseBackgroundSyncOptions): { enabled: boolean; setEnabled: (enabled: boolean) => Promise<void>; status: BackgroundSyncStatus; reason?: string; error?: Error; flush: () => Promise<void>; }
```

| Parameter | Type | Details |
| --- | --- | --- |
| `__0` | `UseBackgroundSyncOptions` | — |

**Returns:** `{ enabled: boolean; setEnabled: (enabled: boolean) => Promise<void>; status: BackgroundSyncStatus; reason?: string; error?: Error; flush: () => Promise<void>; }`.

### Learn the workflow

Continue with [Bluetooth](/native-sdk/guide/bluetooth) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/hooks/use-background-sync.ts#L15).