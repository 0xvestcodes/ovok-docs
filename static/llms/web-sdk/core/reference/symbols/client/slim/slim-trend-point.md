---
title: "SlimTrendPoint"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SlimTrendPoint

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SlimTrendPoint } from '@ovok/core';
```

### TypeScript shape

```ts
type SlimTrendPoint = {
    timestamp: string;
    timestampMs: number;
    data: number | null;
    maxThreshold?: number;
    minThreshold?: number;
    maxBaseLine?: number;
    minBaseLine?: number;
    pointTimestamp?: string;
    pointTimestampRange?: {
        start?: string;
        end?: string;
    };
    deviceManufacturer?: string;
    deviceModel?: string;
    deviceId?: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `timestamp` | `string` | — |
| `timestampMs` | `number` | — |
| `data` | `number \| null` | — |
| `maxThreshold` | `number` | Optional. — |
| `minThreshold` | `number` | Optional. — |
| `maxBaseLine` | `number` | Optional. — |
| `minBaseLine` | `number` | Optional. — |
| `pointTimestamp` | `string` | Optional. — |
| `pointTimestampRange` | `{ start?: string; end?: string; }` | Optional. — |
| `deviceManufacturer` | `string` | Optional. — |
| `deviceModel` | `string` | Optional. — |
| `deviceId` | `string` | Optional. — |
### Learn the workflow

Continue with [Slim Apis](../../../../slim-apis.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/slim/types.ts#L280).