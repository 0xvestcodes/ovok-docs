---
title: "CheckmePodFrameReader"
description: "Reads split and concatenated Checkme Pod notifications with CRC validation."
---

# CheckmePodFrameReader

Reads split and concatenated Checkme Pod notifications with CRC validation.

**Kind:** Class<br />
**Package:** `@ovok/native`

### Import

```ts
import { CheckmePodFrameReader } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(): CheckmePodFrameReader
```

This class has no public constructor parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `readFrame` | `(buffer: readonly string[]): FrameReadResult` | — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/checkme/checkme-pod.protocol.ts#L129).