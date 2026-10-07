---
title: Signals integration
description: Enroll patients, configure thresholds, review alert episodes, and handle structured Signals errors.
---

# Signals integration

The React SDK exposes Ovok's connected Signals workflows: patient enrollment, thresholds, alert episodes, raw alerts, acknowledgement, notes, and project-level integration settings. The SDK is the application client; the backend and Signals service own the configured evaluation and result flow.

Read [Working with Signals](https://docs.ovok.com/signals/connected-ovok) for the end-to-end contract, and the [Signals API](https://docs.ovok.com/signals) for route details, prerequisites, and returned data.

## Enrollment, settings, and thresholds

| Workflow | Client methods | React hooks |
| --- | --- | --- |
| Enable a patient for Signals | `enableSignalsForPatient()` | `useEnableSignalsForPatient()` |
| Read and update integration settings | `getSignalsSettings()`, `updateSignalsSettings()` | `useSignalsSettings()`, `useUpdateSignalsSettings()` |
| Read thresholds | `getSignalsThresholds()` | `useSignalsThresholds()` |
| Create, update, or remove thresholds | `setSignalsThreshold()`, `removeSignalsThreshold()` | `useSetSignalsThreshold()`, `useRemoveSignalsThreshold()` |
| Review unconfirmed limits | `listUnconfirmedLimits()`, `repushUnconfirmedLimits()` | `useUnconfirmedLimits()`, `useRepushUnconfirmedLimits()` |

Read the threshold before rendering an edit control. The response describes which values are editable and where they came from. Do not assume that a threshold exists, is editable, or can be deleted because the UI has a control for it. Let the server validate the change and surface its structured response.

## Alert episodes and raw alerts

Episode and raw-alert APIs represent different views. Use the episode endpoints for the alert lifecycle shown to the user; use raw-alert methods only when the documented workflow needs the underlying alert items.

The client methods include listing and reading alerts, acknowledging an episode or raw alert, and listing/creating/updating/deleting notes attached to the supported alert type. Keep a stable alert identifier in route state, refresh after acknowledgement, and distinguish an acknowledged alert from one whose clinical follow-up is complete.

## Example: review and acknowledge an alert

```ts
const page = await client.listSignalsAlerts({
  status: 'OPEN',
  limit: 25,
});

const alert = page.items[0];
if (alert) {
  const detail = await client.getSignalsAlert(alert.id);
  await client.acknowledgeSignalsAlert(detail.id);
}
```

Use exact filter names, paging fields, and response shapes from the installed declarations. In React, prefer `useSignalsAlerts()`, `useSignalsAlert()`, and `useAcknowledgeSignalsAlert()` when their request/mutation lifecycle matches the screen.

## Vital data and forwarding

Keep writing and reading measurements through the documented Ovok data path. For patients enrolled in Signals, Ovok forwards eligible readings according to the current documented forwarding behavior. Do not infer which codes or device measurements are eligible from the SDK's measurement enum or create a parallel forwarding path.

Review the current [Signals integration guide](https://docs.ovok.com/signals/connected-ovok) together with [Data ingestion](https://docs.ovok.com/data-ingestion). Those backend pages are authoritative when forwarding rules evolve.

## Structured errors and retries

Signals operations can return `SignalsError`. Use `isSignalsError(error)` and its structured fields to distinguish service, validation, authorization, and throttling outcomes. Do not retry permission or validation failures automatically. Use bounded backoff only for retryable transport/service failures and make UI state clear when a request is still pending.

## Product and regulatory boundary

The SDK provides API calls and UI state. It does not determine whether an application is a medical device, define an integrator's intended purpose, or replace the product's regulatory assessment. For the service's intended purpose, status, and integrator considerations, use the dedicated [Signals documentation](https://docs.ovok.com/signals).
