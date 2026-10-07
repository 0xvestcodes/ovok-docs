---
title: Bluetooth device instructions
description: Show an SDK-hosted instruction PDF for an integrated Bluetooth device.
---

# Bluetooth device instructions

`@ovok/native/bt-device-instructions` exports `BTDeviceInstruction`, its prop type, and the `DEVICE_INSTRUCTION_PDFS` mapping. The component chooses a manual from the integrated device enum and delegates rendering to `PDFViewer`.

~~~tsx
import { BTDeviceInstruction } from "@ovok/native/bt-device-instructions";
import { IntegratedDevices } from "@ovok/native/bt-management";

<BTDeviceInstruction deviceType={IntegratedDevices.BP2} />;
~~~

The mapping is maintained by the SDK and is not an app-configurable URL base. Some devices currently have no manual URL; handle `onError` and provide a fallback in the app.

See [BTDeviceInstruction](/native-sdk/components/bt-device/bt-device-instruction) for props and [PDFViewer](/native-sdk/components/pdf) for displaying arbitrary documents.
