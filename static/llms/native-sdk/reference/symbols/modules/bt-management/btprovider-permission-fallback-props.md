---
title: "BTProviderPermissionFallbackProps"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# BTProviderPermissionFallbackProps

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { BTProviderPermissionFallbackProps } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface BTProviderPermissionFallbackProps {
    status: Exclude<BluetoothPermissionStatus, "unknown" | "granted">;
    request: () => Promise<boolean>;
    openSettings: () => void;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `status` | `Exclude<BluetoothPermissionStatus, "unknown" \| "granted">` | — |
| `request` | `(): Promise<boolean>` | — |
| `openSettings` | `(): void` | — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/types/btprovider-props.ts#L5).