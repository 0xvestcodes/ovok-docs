---
title: Save an Ovok Patient threshold configuration
sidebar_label: Save Ovok threshold configuration
description: "Save Ovok’s Patient threshold model and optionally push it to Signals."
---

# Save an Ovok Patient threshold configuration

| Method | Path |
| --- | --- |
| `PUT` | `/fhir/R4/Patient/:id/threshold` |

[Shared authentication, project scope, and response conventions](/signals/connected-ovok#before-you-call-the-routes).

This FHIR route saves Ovok's patient-threshold configuration. Its request and response are Ovok's threshold representation, not a standard FHIR `Patient` resource. It is distinct from the direct Signals absolute-band routes above. The request describes the patient threshold model in Ovok; `updateOnSignals=true` additionally pushes the saved configuration to Signals for evaluation.

The unversioned and R5 aliases are `/fhir/Patient/:id/threshold` and `/fhir/R5/Patient/:id/threshold`.

| Requirement or input | Details |
| --- | --- |
| Access policy | `signals_config:update`, `signals_silence:update`, and Patient `update` |
| `:id` | Ovok/Medplum Patient id. |
| Query `updateOnSignals` | `true` pushes the saved configuration to Signals; `false` or omission saves only in Ovok. |
| Body | Ovok's Patient-threshold payload requires `patientId`, `status` (`active` or `revoked`), and `settings`. `patientId` should match `:id`. `settings` may define heart rate, mean heart rate, respiratory rate, mean respiratory rate, duration out of bed, sleep duration, number of times out of bed, oxygen saturation, pulse rate, perfusion index, and body temperature. Metric details use `mode` (`organization` or `patient`), `enabled`, `absolute` and/or `relative` bounds, and optional periods/averages as appropriate to that metric. |
| Success | `200` with the saved threshold resource. |

```bash
curl --request PUT \
  --url 'https://api.sandbox.ovok.com/fhir/R4/Patient/3f1c2b7e-8d4a-4c1e-9b2f-6a7d5e4c3b21/threshold?updateOnSignals=true' \
  --header "Authorization: Bearer ${OVOK_TOKEN}" \
  --header 'Content-Type: application/fhir+json' \
  --data '{
    "patientId": "3f1c2b7e-8d4a-4c1e-9b2f-6a7d5e4c3b21",
    "status": "active",
    "settings": {
      "heartRate": {
        "mode": "patient",
        "enabled": true,
        "absolute": { "enabled": true, "min": 45, "max": 120 }
      }
    }
  }'
```

`updateOnSignals` defaults to `false`; a body save alone does not mean Signals is already using the new settings. If the push fails, Ovok keeps the saved configuration, returns `502`, and queues background retries (up to five attempts over about an hour). The error says that Signals may still be evaluating against the previous settings. If the update has not reached Signals after the retry window, save the threshold again.

The FHIR threshold payload supports more than a simple low/high band. Use the direct `/v1/signals` threshold routes when the task is to inspect or edit one Signals absolute band. Use this Patient route when your application is saving Ovok's full threshold configuration and wants Ovok to synchronize it to Signals.
