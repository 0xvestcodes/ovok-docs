---
title: "CheckmePodRealtimeReading"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# CheckmePodRealtimeReading

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { CheckmePodRealtimeReading } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface CheckmePodRealtimeReading {
    pulseRate: number;
    bloodOxygen: number;
    perfusionIndex: number;
    temperature: number;
    oxygenState: number;
    temperatureState: number;
    battery: number;
    batteryState: number;
    runStatus: number;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `pulseRate` | `number` | — |
| `bloodOxygen` | `number` | — |
| `perfusionIndex` | `number` | — |
| `temperature` | `number` | — |
| `oxygenState` | `number` | — |
| `temperatureState` | `number` | — |
| `battery` | `number` | — |
| `batteryState` | `number` | — |
| `runStatus` | `number` | — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/checkme/checkme-pod.protocol.ts#L93).