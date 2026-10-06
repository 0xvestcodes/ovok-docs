---
title: "recordedAtFromViatomFileName"
description: "Reads the recording time encoded in the ER file name, when present."
---

# recordedAtFromViatomFileName

Reads the recording time encoded in the ER file name, when present.

**Kind:** Function  
**Package:** `@ovok/native`

### Import

```ts
import { recordedAtFromViatomFileName } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(name: string): Date | undefined
```

| Parameter | Type | Details |
| --- | --- | --- |
| `name` | `string` | — |

**Returns:** `Date | undefined`.

### Learn the workflow

Continue with [Bluetooth](../../../../bluetooth.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/bt-management/services/devices/viatom/viatom.ecg-files.ts#L27).