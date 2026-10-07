---
title: "BTManager.pauseScan"
description: "Pauses discovery without tearing down devices or their callbacks.\n\nUse this when an app temporarily stops scanning, for example while it is in the\nbackground but an alrea"
---

# BTManager.pauseScan

Pauses discovery without tearing down devices or their callbacks.

Use this when an app temporarily stops scanning, for example while it is in the
background but an already-connected device may still deliver a measurement.

**Kind:** Class method<br />
**Package:** `@ovok/native`

### Import

```ts
import { BTManager } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
pauseScan(): void
```

This symbol has no call parameters.

### Class

This method is available on `BTManager`.
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/bt-manager.ts#L272).