---
title: "defineRecordedDeviceFrames"
description: "A registry helper lets an app keep fixtures for every device it supports."
---

# defineRecordedDeviceFrames

A registry helper lets an app keep fixtures for every device it supports.

**Kind:** Function  
**Package:** `@ovok/native`

### Import

```ts
import { defineRecordedDeviceFrames } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
<T extends string>(fixtures: Record<T, readonly RecordedBleFrame[]>): Readonly<Record<T, readonly RecordedBleFrame[]>>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `fixtures` | `Record<T, readonly RecordedBleFrame[]>` | — |

**Returns:** `Readonly<Record<T, readonly RecordedBleFrame[]>>`.

### Learn the workflow

Continue with [Bluetooth](../../../../bluetooth.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/bt-management/testing/recorded-frames.ts#L27).