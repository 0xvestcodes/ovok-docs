---
title: "IService"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# IService

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { IService } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface IService {
    uuid: string;
    monitorUuids: IMonitorCharacteristic[];
    writeUuid?: IWriteCharacteristic;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `uuid` | `string` | — |
| `monitorUuids` | `IMonitorCharacteristic[]` | — |
| `writeUuid` | `IWriteCharacteristic` | Optional. — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/types/service.type.ts#L4).