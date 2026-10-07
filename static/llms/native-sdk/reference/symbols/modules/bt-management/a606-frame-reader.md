---
title: "A606FrameReader"
description: "Reads the `& C/D ... checksum` frames used by Viatom's ZH-SG glucose protocol."
---

# A606FrameReader

Reads the `& C/D ... checksum` frames used by Viatom's ZH-SG glucose protocol.

**Kind:** Class<br />
**Package:** `@ovok/native`

### Import

```ts
import { A606FrameReader } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(): A606FrameReader
```

This class has no public constructor parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `readFrame` | `(buffer: readonly string[]): FrameReadResult` | — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/a606/a606.frame-reader.ts#L13).