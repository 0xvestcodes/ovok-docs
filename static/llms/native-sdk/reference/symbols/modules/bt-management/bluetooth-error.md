---
title: "BluetoothError"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# BluetoothError

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Class<br />
**Package:** `@ovok/native`

### Import

```ts
import { BluetoothError } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(code: BluetoothErrorCode, message: string, translationKey?: string | undefined, originalError?: unknown | undefined): BluetoothError
```

| Parameter | Type | Details |
| --- | --- | --- |
| `code` | `BluetoothErrorCode` | — |
| `message` | `string` | — |
| `translationKey` | `string` | — |
| `originalError` | `unknown` | — |

**Returns:** `BluetoothError`.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `name` | `"BluetoothError"` | — |
| `code` | `BluetoothErrorCode` | — |
| `translationKey` | `string` | Optional. — |
| `originalError` | `unknown` | Optional. — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/types/bluetooth-error.ts#L22).