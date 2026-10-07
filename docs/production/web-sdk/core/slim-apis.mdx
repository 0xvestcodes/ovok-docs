---
title: Slim APIs
description: Use typed remote-monitoring operations for patient, device, telemetry, notification, trend, and location workflows.
---

# Slim APIs

Slim is Ovok's dashboard-oriented API for care operations. The React SDK exposes its operational data as typed client methods and hooks. Use FHIR resources for standard clinical records and interoperation; use Slim when an application needs the prepared monitoring views and actions described in the [Slim API reference](https://docs.ovok.com/slim-apis).

## Capability areas

| Capability | Representative client methods | What the methods support |
| --- | --- | --- |
| Patient operations | `listSlimPatients()`, `getSlimPatient()`, `getSlimPatientEverything()`, `getSlimPatientCurrentVitals()`, `createSlimPatient()`, `updateSlimPatient()`, `deleteSlimPatient()` | Patient list/detail and selected care operations |
| Device inventory | `listSlimDevices()`, `getSlimDevice()`, `createSlimDevice()`, `updateSlimDevice()`, `deleteSlimDevice()`, `assignSlimDeviceToProject()` | Device inventory and project assignment |
| Live data | `listSlimLiveDevices()`, `listSlimLiveTelemetry()`, `getSlimDeviceTelemetry()`, `getSlimDeviceSleepStatus()` | Current/live readings, per-device telemetry and sleep status |
| Observation indexes | `listSlimEffectiveObservationIds()`, `listSlimLastObservationIds()`, device-specific ID methods | Resolve the effective or latest Observation identifiers for supported views |
| Notices and alarm actions | `listSlimAlarms()`, `acknowledgeSlimAlarm()`, `listSlimOutOfBedNotifications()`, medical-notification methods | Read operational notices and acknowledge supported items |
| Thresholds and account context | Slim threshold v2 methods, unconfirmed limits and repush methods | Load or update threshold data when the project and user can perform the operation |
| Trends and reporting | Vitals trends, sleep statistics, patient PDF export | Render longitudinal views and export the supported report |
| Locations and zones | Location and zone list/detail/create/update/delete methods; zone device counts | Organize operational devices and care areas |

Use the [API map](./api-surface.mdx) for the top-level feature grouping and installed TypeScript declarations for precise query and response types. Slim response types are not interchangeable with raw FHIR resources.

## Read data and drive the UI from server state

```ts
const page = await client.listSlimPatients({ residentState: 'active' });
const devices = await client.listSlimDevices();
const telemetry = await client.getSlimDeviceTelemetry(deviceId);
const alarms = await client.listSlimAlarms({ limit: 25 });
```

A successful request confirms that the server returned the current view for this request. It does not mean the data is real-time, clinically reviewed, or safe to present without context. Include the response timestamp, units, patient identity, and empty/stale states where the response contract supplies them.

## Use the more specific notification methods

The broad `listSlimNotifications()` method is deprecated in favor of dedicated notification and alarm methods. Prefer the method that matches the interaction:

- Use alarm methods for alarm lists and acknowledgement.
- Use out-of-bed notification methods for those events.
- Use medical notification methods for clinical notices.
- Use recent-list helpers only when the UI explicitly needs the short recent view.

Keep acknowledgement separate from the clinical response to an event. Acknowledging a notice records a workflow action; it does not alter the underlying measurement or establish that an intervention happened.

## Authorization and configuration

Slim calls use the signed-in identity and project context. The backend checks AccessPolicy, membership, features, settings, and workflow-specific restrictions. A screen that is hidden in the UI is not an access boundary.

Before releasing an operations dashboard, verify the required [Access Policies](https://docs.ovok.com/access-policies), [Settings and features](https://docs.ovok.com/settings-and-features), and server route behavior. Use the backend reference for pagination, query operators, status transitions, and response envelopes.
