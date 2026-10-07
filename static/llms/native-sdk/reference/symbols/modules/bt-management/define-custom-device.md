---
title: "defineCustomDevice"
description: "Validates a declaration and compiles it into a runnable device.\n\nEvery rule the declarative decoder relies on is checked here, at registration, because the\nalternative is"
---

# defineCustomDevice

Validates a declaration and compiles it into a runnable device.

Every rule the declarative decoder relies on is checked here, at registration, because the
alternative is a plausible wrong number at read time. Registration fails loudly - it
throws, naming the exact position in the declaration - and a device that fails to compile
is never scanned for.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { defineCustomDevice } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(spec: CustomDeviceSpec, options?: { decorateReading?: CustomReadingDecorator; createFrameHandler?: CustomFrameHandlerFactory; frameReader?: FrameReader; }): CustomDeviceDefinition
```

| Parameter | Type | Details |
| --- | --- | --- |
| `spec` | `CustomDeviceSpec` | — |
| `options` | `{ decorateReading?: CustomReadingDecorator; createFrameHandler?: CustomFrameHandlerFactory; frameReader?: FrameReader; }` | — |

**Returns:** `CustomDeviceDefinition`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/custom/define-custom-device.ts#L190).