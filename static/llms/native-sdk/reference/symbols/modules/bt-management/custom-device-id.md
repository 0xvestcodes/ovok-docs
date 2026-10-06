---
title: "CustomDeviceId"
description: "Identifier of a device registered through defineCustomDevice.\nBranded so it never silently collapses into the IntegratedDevices union."
---

# CustomDeviceId

Identifier of a device registered through defineCustomDevice.
Branded so it never silently collapses into the IntegratedDevices union.

**Kind:** Type alias  
**Package:** `@ovok/native`

### Import

```ts
import { CustomDeviceId } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
type CustomDeviceId = string & {
    readonly [customDeviceIdBrand]: true;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `__@customDeviceIdBrand@703` | `true` | — |
### Learn the workflow

Continue with [Bluetooth](../../../../bluetooth.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/bt-management/types/custom-device-id.ts#L7).