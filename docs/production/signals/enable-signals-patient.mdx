---
title: Enable Signals for a Patient
sidebar_label: Enable Signals for a Patient
description: "Enroll an existing Ovok Patient in Signals through the Patient enable-signals operation."
---

# Enable Signals for a Patient

| Method | Path |
| --- | --- |
| `POST` | `/fhir/R4/Patient/:id/$enable-signals` |

[Shared authentication, project scope, and response conventions](/signals/connected-ovok#before-you-call-the-routes).

Use this for a Patient that already exists in the project and was created without Signals. The unversioned and R5 aliases are also available: `/fhir/Patient/:id/$enable-signals` and `/fhir/R5/Patient/:id/$enable-signals`.

| Requirement | Details |
| --- | --- |
| Access policy | `signals_config:update` and Patient `update` |
| Request | No body; `:id` is the Ovok/Medplum Patient id |
| Success | `200`; returns `patientId`, `signalsPatientId`, and `enabled: true` |
| Retry behavior | Idempotent. If the Patient is already enrolled, Ovok returns the same Signals id and completes any missing enrollment setup. |
| Failure | `403` for missing permission; `404` when the Patient cannot be found in the caller's project; `503 signals_mint_failed` if provisioning does not complete. A failed operation leaves no partial enrollment, so retrying is safe. |

```bash
curl --request POST \
  --url 'https://api.sandbox.ovok.com/fhir/R4/Patient/3f1c2b7e-8d4a-4c1e-9b2f-6a7d5e4c3b21/$enable-signals' \
  --header "Authorization: Bearer ${OVOK_TOKEN}"
```

This operation is also listed in the [Ovok primitives reference](/primitives/enable-signals-patient).
