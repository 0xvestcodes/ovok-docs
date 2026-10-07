---
title: "parsePulsebitEcgRecords"
description: "Decodes the 17-byte ECG index used by Pulsebit and Checkme EX."
---

# parsePulsebitEcgRecords

Decodes the 17-byte ECG index used by Pulsebit and Checkme EX.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { parsePulsebitEcgRecords } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(bytes: readonly string[]): PulsebitEcgRecord[]
```

| Parameter | Type | Details |
| --- | --- | --- |
| `bytes` | `readonly string[]` | — |

**Returns:** `PulsebitEcgRecord[]`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/checkme/checkme.protocol.ts#L435).