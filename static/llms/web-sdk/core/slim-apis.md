---
title: Slim APIs
description: Use the typed Slim client for operational patient, device, telemetry, and notification workflows.
---

# Slim APIs

Slim is Ovok's dashboard-facing API for care operations. The SDK exposes typed client methods and React hooks for patients, devices, telemetry, alarms, and notifications. Use Slim when the application needs these operational views; use FHIR resources for clinical records and standard interoperability.

```ts
const patients = await client.listSlimPatients({ residentState: 'active' });
const devices = await client.listSlimDevices();
const currentTelemetry = await client.getSlimDeviceTelemetry(deviceId);
const recentNotifications = await client.getRecentSlimNotifications(10);
```

The exact query and response types are exported from `@ovok/core`; check them in your editor rather than treating examples as exhaustive. Slim requests still use the authenticated project's AccessPolicy and server-side feature gates.

For the route model, supported workflows, and API-specific details, use the [Slim APIs documentation](https://docs.ovok.com/slim-apis). The SDK does not replace the backend's authorization or ingestion services.
