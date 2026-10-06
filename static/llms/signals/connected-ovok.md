---
title: Working with Signals as a connected part of Ovok
sidebar_label: Working with Signals
sidebar_position: 1
description: Integrate Actimi Signals through Ovok: enroll patients, manage thresholds, read and acknowledge alerts, add notes, and configure a Signals tenant.
---

# Working with Signals as a connected part of Ovok

Signals is Ovok's connected alert-evaluation service. Your application uses Ovok APIs; it does not need Signals credentials or a direct connection to Signals.

For every Patient enrolled in Signals, **all vital-sign data Ovok receives is sent to Signals for evaluation**. Ovok stores and exposes clinical data through FHIR, forwards the vital data to Signals, and makes the returned alert decisions available to your application. Signals evaluates the readings and rules; Ovok does not independently evaluate vital-sign alerts.

## How the parts fit together

1. A supported device or connected system sends measurements into Ovok.
2. Ovok stores the clinical data as FHIR resources and forwards all vital-sign data for enrolled Patients to Signals.
3. Signals evaluates the data using the configured rules and returns alert decisions.
4. Your application reads alert episodes or individual alerts from Ovok, acknowledges them, and records workflow notes through Ovok.

Use the [FHIR APIs](/api/fhir/r4) for the standard Patient and clinical-resource operations. Use the `/v1/signals` routes below for Signals alert feeds, per-patient Signals bands, notes, and tenant settings. The FHIR patient-threshold route is a separate configuration surface; it stores the Ovok threshold model and can optionally push that model to Signals.

## Before you call the routes

| Requirement | Details |
| --- | --- |
| API host | The examples target `https://api.sandbox.ovok.com`. Use the API host for the environment your project belongs to. |
| Authentication | Send a valid project bearer token in `Authorization`. These are authenticated API routes. |
| Signals permissions | Configure the custom policy rows described in [Signals route policies](/access-policies/signals). |
| Patient permissions | Patient-specific operations also require the matching Patient interaction in the caller's AccessPolicy. The Patient must belong to the token's project. |
| Client applications | Integrations do not inherit a project admin's Signals bypass. Give the `ClientApplication` its own exact Signals capability rows and Patient permissions. |

The endpoints validate request shapes strictly. Unknown query parameters and unknown body fields are rejected. An invalid or expired token returns `401`; insufficient capability, Patient access, or route role returns `403`. A missing or out-of-scope Patient or alert generally returns `404`. Signals transport failures are returned as `503 signals_unavailable`, except where an endpoint has a more specific behavior below.

### Signals alert episodes and raw alerts

An **episode** groups a period of alerting for a patient and a code. Episodes are available while the project's `episodicAlerts` setting is on. Acknowledging an episode closes it; a later breach can open another episode.

A **raw alert** represents one individual Signals alert. Raw alerts remain available whether or not `episodicAlerts` is enabled. A reading can recover and resolve a raw alert without anyone acknowledging it; the `acknowledged` filter tracks acknowledgement separately from the alert's `status`.

Alert objects include both `patientId` (the Ovok/Medplum Patient id) and `signalsPatientId` (the id used by Signals). Use `patientId` in Ovok routes and FHIR references.

## Enroll a Patient in Signals

### Create a Patient with Signals enabled

`POST /fhir/R4/Patient?withSignals=true` creates the FHIR Patient and provisions its Signals enrollment as one operation. Use this when your application creates a new Patient that should be monitored from the start. The unversioned and R5 aliases are `/fhir/Patient` and `/fhir/R5/Patient`. The query flag accepts `true` or `false`; it is `false` when omitted. Patient creation still needs the caller's normal FHIR create permission; this route does not add a separate `signals_*` capability check.

```bash
curl --request POST \
  --url 'https://api.sandbox.ovok.com/fhir/R4/Patient?withSignals=true' \
  --header "Authorization: Bearer ${OVOK_TOKEN}" \
  --header 'Content-Type: application/fhir+json' \
  --data '{
    "resourceType": "Patient",
    "name": [{ "family": "Muster", "given": ["Anna"] }]
  }'
```

With `withSignals=true`, a failed Signals enrollment rolls back the Patient creation instead of leaving a half-enrolled Patient. On success, the route returns `201` with the created FHIR `Patient`, including its server-assigned `id`. Without the flag, it creates a normal Patient without enrolling it in Signals.

### Enable Signals for an existing Patient

#### `POST /fhir/R4/Patient/:id/$enable-signals`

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

## Read and manage Signals alert bands

These `/v1/signals` routes read or change the absolute bands held by Signals for one enrolled Patient. They do not calculate alerts. `code` can be a LOINC code, an MDC code, or another key used by a reading, such as `PI`.

### `GET /v1/signals/patients/:patientId/thresholds`

Lists the thresholds Signals currently holds for one enrolled Patient. This is a live read from Signals; Ovok does not derive these values from Observation data.

| Requirement or result | Details |
| --- | --- |
| Access policy | `signals_config:read` and Patient `read` |
| Input | `:patientId` is the Ovok/Medplum Patient id. No query or body. |
| Success | `200` with `patientId` and a `thresholds` array |
| `409` | `signals_patient_not_enrolled` if the Patient has no Signals enrollment. |
| `404` | Patient does not exist, belongs to another project, or is not readable by the caller. |

Each threshold row has these fields:

| Field | Meaning |
| --- | --- |
| `code` | Measurement code or key that the band applies to. |
| `low`, `high` | Numeric bounds; `null` means that side is unbounded or cannot be represented as an absolute band. |
| `editable` | `false` when the stored rule is not a plain absolute band Ovok can safely replace, such as a rule using constants or a certified algorithm score. |
| `version`, `updatedAt` | Signals' rule version and last update time; either can be `null`. |
| `source` | `organization`, `individual`, `auto`, or `unknown`, based on the band metadata. |

An `editable: false` row is informational. Do not try to replace it through the threshold `PUT` route.

```bash
curl --request GET \
  --url 'https://api.sandbox.ovok.com/v1/signals/patients/3f1c2b7e-8d4a-4c1e-9b2f-6a7d5e4c3b21/thresholds' \
  --header "Authorization: Bearer ${OVOK_TOKEN}"
```

### `PUT /v1/signals/patients/:patientId/thresholds/:code`

Sets one absolute band directly in Signals for one Patient. It creates or replaces that Patient's individual band. An individual band overrides a project-wide band for that Patient, and later project-wide pushes leave the individual override intact.

| Requirement or input | Details |
| --- | --- |
| Access policy | `signals_config:update` and Patient `update`; a change that makes alerts less likely also needs `signals_silence:update`. |
| Caller profile | A person profile is required so Ovok can record the change. A `ClientApplication` or Bot cannot perform this write. |
| `:patientId` | Ovok/Medplum Patient id. |
| `:code` | 1–64 letters, digits, `.`, `_`, or `-`; must start with a letter or digit. Examples include `8867-4`, `131328`, and `PI`. |
| Body | `low` and `high` are finite numbers or `null`; at least one must be non-null, and when both are numbers `low` must be less than `high`. `reason` is required in the body and can be `null` unless the change loosens the band. |

```bash
curl --request PUT \
  --url 'https://api.sandbox.ovok.com/v1/signals/patients/3f1c2b7e-8d4a-4c1e-9b2f-6a7d5e4c3b21/thresholds/8867-4' \
  --header "Authorization: Bearer ${OVOK_TOKEN}" \
  --header 'Content-Type: application/json' \
  --data '{ "low": 45, "high": 120, "reason": null }'
```

The change is loosening if it lowers `low`, raises `high`, or removes a bound compared with the stored band. A new band for a code with no existing rule is not treated as loosening. A loosening requires `signals_silence:update` and a non-empty reason (trimmed, maximum 1,000 characters).

The response is the threshold row Signals saved, using the fields listed for the `GET` route. Ovok audits the before and after values on the Patient. If auditing fails or Signals saves a different band than requested, Ovok attempts to restore the prior rule.

| Status | Meaning |
| --- | --- |
| `403` | Missing Signals capability, Patient update access, person profile, or the extra silence permission for a loosening change. |
| `404` | Patient is missing, outside the project, or not readable. |
| `409 signals_patient_not_enrolled` | Patient is not enrolled in Signals. |
| `409 signals_threshold_not_editable` | Existing rule cannot safely be represented as an editable absolute band. |
| `409` | Another write to this Patient and code is in progress. Retry after it completes. |
| `422 signals_code_invalid` | `:code` contains unsupported characters, is empty, or is longer than 64 characters. Other `422` responses indicate an invalid band or a missing reason. |
| `503 signals_audit_failed` or `signals_write_mismatch` | Ovok restored the previous trigger; it is safe to retry. |
| `503 signals_undo_failed` | The Signals change could not be restored after an audit failure; operator follow-up is required. |
| `503 signals_unavailable` | Signals could not be reached or returned an unusable response. |

### `DELETE /v1/signals/patients/:patientId/thresholds/:code`

Removes a threshold from Signals so that Signals stops alerting on that code for the Patient. Removing a band always counts as silencing.

| Requirement or input | Details |
| --- | --- |
| Access policy | `signals_silence:update` and Patient `update` |
| Caller profile | A person profile is required for the audit record. |
| Reason | Required. Send `?reason=` or a JSON body with `reason`; the query value wins if both are supplied. The reason is trimmed and limited to 1,000 characters. |
| Success | `204 No Content`; there is no response body. |

```bash
curl --request DELETE \
  --url 'https://api.sandbox.ovok.com/v1/signals/patients/3f1c2b7e-8d4a-4c1e-9b2f-6a7d5e4c3b21/thresholds/8867-4?reason=Monitoring%20plan%20changed' \
  --header "Authorization: Bearer ${OVOK_TOKEN}"
```

Ovok records the removed band on the Patient and clears its cached threshold copy. If the audit write fails, Ovok attempts to recreate the rule; Signals may assign the restored rule a new id and version.

| Status | Meaning |
| --- | --- |
| `403` | Missing `signals_silence:update`, Patient update access, or person profile. |
| `404` | Patient is missing, outside the project, unreadable, or has no editable threshold for `:code`. |
| `409 signals_patient_not_enrolled` | Patient is not enrolled in Signals. |
| `409 signals_threshold_not_editable` | The existing rule is not an editable absolute band. |
| `409` | Another write to this Patient and code is in progress. |
| `422` | Missing reason, invalid code, or an unknown query/body field. |
| `503 signals_audit_failed` | The removal was restored; retrying is safe. |
| `503 signals_undo_failed` | The removal remains but its Ovok audit could not be completed; operator follow-up is required. |

## Read and acknowledge alert episodes

Episode routes require `signals_alerts:read` to view and `signals_alerts:update` to acknowledge. Acknowledgement additionally requires Patient `update` and a person profile that Ovok can record as the actor.

### `GET /v1/signals/alerts`

Lists the project's episodes, newest first. Ovok asks Signals for results and removes episodes whose Patient is outside the caller's readable scope. Because filtering can make a page short, a non-null `nextCursor` means there may still be more results even when fewer than `limit` items were returned.

| Query parameter | Accepted values and meaning |
| --- | --- |
| `status` | `OPEN` or `CLOSED`, as reported by Signals. |
| `since` | ISO 8601 date-time with an offset. |
| `acknowledged` | `true` or `false`. |
| `codes` | Comma-separated LOINC codes. |
| `limit` | Integer 1–50; defaults to 50. |
| `cursor` | Opaque cursor previously returned by this route for this same project. |

The result is `{ items, nextCursor }`. Each item has `id`, `patientId`, `signalsPatientId`, `code`, and `status`, plus Signals episode fields. `noteCount` is the count of notes on the episode, including notes attached to its raw alerts; it can be `null` if the count could not be read.

```bash
curl --get 'https://api.sandbox.ovok.com/v1/signals/alerts' \
  --header "Authorization: Bearer ${OVOK_TOKEN}" \
  --data-urlencode 'status=OPEN' \
  --data-urlencode 'acknowledged=false' \
  --data-urlencode 'limit=20'
```

| Status | Meaning |
| --- | --- |
| `403` | Missing `signals_alerts:read`. |
| `409 signals_episodes_disabled` | Project setting `episodicAlerts` is off. Use the raw-alert routes if those results are needed. |
| `422` | Invalid query, unknown parameter, cursor from another project/list, or Signals rejected the filter. |
| `503 signals_unavailable` | Signals could not be reached or returned an unusable response. |

### `GET /v1/signals/alerts/:episodeId`

Reads one episode and its readings. `:episodeId` is the Signals episode id, not the Patient id. Ovok verifies the episode belongs to the caller's project and that the caller can read its Patient. Any missing episode, missing Patient mapping, cross-project result, or unreadable Patient is returned as the same `404` to avoid disclosing whether the record exists.

| Requirement or result | Details |
| --- | --- |
| Access policy | `signals_alerts:read` and Patient `read` |
| Success | `200` with the episode, `patientId`, `signalsPatientId`, and `noteCount` |
| `409 signals_episodes_disabled` | The project's `episodicAlerts` setting is off. |
| `404` | Episode is missing, outside the project, or tied to a Patient the caller cannot read. |

```bash
curl --request GET \
  --url 'https://api.sandbox.ovok.com/v1/signals/alerts/0b6f8c1e-2a4d-4e7b-9c3f-1d5e8a7b6c4d' \
  --header "Authorization: Bearer ${OVOK_TOKEN}"
```

### `POST /v1/signals/alerts/:episodeId/ack`

Acknowledges and closes an episode. A later reading that breaches the rule can open a new episode.

| Requirement or result | Details |
| --- | --- |
| Access policy | `signals_alerts:update` and Patient `update` |
| Caller profile | A person profile is required and recorded as `acknowledgedActor`. |
| Request | No body. `:episodeId` is the Signals episode id. |
| Success | `200` with the updated episode. The acknowledgment response has `noteCount: null`. |
| Idempotency | If the episode was already acknowledged, Ovok does not acknowledge it again. It records this call as already acknowledged and returns the episode unchanged. |

```bash
curl --request POST \
  --url 'https://api.sandbox.ovok.com/v1/signals/alerts/0b6f8c1e-2a4d-4e7b-9c3f-1d5e8a7b6c4d/ack' \
  --header "Authorization: Bearer ${OVOK_TOKEN}"
```

| Status | Meaning |
| --- | --- |
| `403` | Missing `signals_alerts:update`, Patient update access, or person profile. |
| `404` | Episode is missing, outside the project, or tied to an unreadable Patient. |
| `409 signals_episodes_disabled` | Project episode alerts are disabled. |
| `409` | Another acknowledgement for this episode is running. Retry after it completes. |
| `503 signals_audit_failed` | The audit record could not be created, so the acknowledgement was not sent. Retrying is safe. |

## Read and acknowledge raw alerts

Raw-alert routes work whether `episodicAlerts` is on or off. They are useful when an application needs each individual alert event rather than the episode that groups multiple readings.

### `GET /v1/signals/raw-alerts`

Lists individual alerts newest first. Ovok filters out results for Patients the caller cannot read and reads up to three Signals pages to fill a page after filtering. When filtering thins a page, continue using `nextCursor` until it is `null`, even if the current page contains fewer than `limit` items.

| Query parameter | Accepted values and meaning |
| --- | --- |
| `status` | `ACTIVE` or `RESOLVED`. `ACTIVE` means the reading still breaches; `RESOLVED` means it recovered or the alert was acknowledged. |
| `acknowledged` | `true` or `false`. Use `false` for items that still need acknowledgement; an alert may already be `RESOLVED` while remaining unacknowledged. |
| `patientId` | Ovok/Medplum Patient id. Requires read access to that Patient. If the Patient is not enrolled, the route returns `409 signals_patient_not_enrolled`. |
| `codes` | Comma-separated LOINC codes. |
| `since` | Inclusive lower bound for `createdAt`, ISO 8601 date-time with an offset. |
| `until` | Exclusive upper bound for `createdAt`, ISO 8601 date-time with an offset. |
| `limit` | Integer 1–50; defaults to 50. |
| `cursor` | Opaque cursor previously returned by this route for this same project. |

The result is `{ items, nextCursor }`. Each raw alert includes `id`, `patientId`, `signalsPatientId`, `code`, `reason`, `valueNumber`, `valueString`, `message`, `observationId`, `triggerCode`, `triggerVersion`, `status`, `createdAt`, `resolvedAt`, `acknowledgedAt`, `acknowledgedBy`, `acknowledgedActor`, and `noteCount`. Signals may add fields; Ovok passes those through.

| `reason` | Meaning |
| --- | --- |
| `TRIGGER` | A measurement breached a configured band. |
| `EMPTY` | A reading arrived without a value. |
| `NOTE` | Signals created an alert associated with a note. |
| `INACTIVE` | The Patient stopped reporting. |

`code` and the corresponding reading fields may be `null` when the alert did not come from a coded measurement, such as an `EMPTY` or `INACTIVE` alert.

```bash
curl --get 'https://api.sandbox.ovok.com/v1/signals/raw-alerts' \
  --header "Authorization: Bearer ${OVOK_TOKEN}" \
  --data-urlencode 'acknowledged=false' \
  --data-urlencode 'limit=20'
```

| Status | Meaning |
| --- | --- |
| `403` | Missing `signals_alerts:read`. |
| `404` | The supplied `patientId` is missing, outside the project, or unreadable. |
| `409 signals_patient_not_enrolled` | The filtered Patient has no Signals enrollment. |
| `422` | Invalid query, unknown parameter, invalid cursor, or Signals rejected the filter. |
| `503 signals_unavailable` | Signals could not be reached or returned an unusable response. |

### `GET /v1/signals/raw-alerts/:alertId`

Reads one individual alert. `:alertId` is the Signals alert id. The route returns the same fields as one item from the raw-alert list. It works when episode alerts are disabled. Every missing, cross-project, or unreadable record returns the same `404`.

| Requirement or result | Details |
| --- | --- |
| Access policy | `signals_alerts:read` and Patient `read` |
| Success | `200` with one raw alert and its note count |
| `404` | Alert is missing, outside the project, or tied to an unreadable Patient. |

```bash
curl --request GET \
  --url 'https://api.sandbox.ovok.com/v1/signals/raw-alerts/7c2e9a4b-1f3d-4b8e-a6c5-2d9f0e1b3a7c' \
  --header "Authorization: Bearer ${OVOK_TOKEN}"
```

### `POST /v1/signals/raw-alerts/:alertId/ack`

Acknowledges and resolves one individual alert. A later breaching reading can create another alert. Unlike episode acknowledgement, this route works when `episodicAlerts` is off.

| Requirement or result | Details |
| --- | --- |
| Access policy | `signals_alerts:update` and Patient `update` |
| Caller profile | A person profile is required and recorded as `acknowledgedActor`. |
| Request | No body. `:alertId` is the Signals alert id. |
| Success | `200` with the updated raw alert and `noteCount: null`. |
| Idempotency | A previously acknowledged alert remains acknowledged; Ovok records the repeated call and returns the existing alert. |

```bash
curl --request POST \
  --url 'https://api.sandbox.ovok.com/v1/signals/raw-alerts/7c2e9a4b-1f3d-4b8e-a6c5-2d9f0e1b3a7c/ack' \
  --header "Authorization: Bearer ${OVOK_TOKEN}"
```

| Status | Meaning |
| --- | --- |
| `403` | Missing `signals_alerts:update`, Patient update access, or person profile. |
| `404` | Alert is missing, outside the project, or tied to an unreadable Patient. |
| `409` | Another acknowledgement for this alert is running. |
| `503 signals_audit_failed` | The audit record could not be created, so the acknowledgement was not sent. Retrying is safe. |

## Add and manage alert notes

An alert note is a practitioner comment stored as a FHIR `Communication`. It does not edit the alert and is not sent to Signals. Ovok also makes these notes available through `/v1/slim/notifications`.

The note response has this shape:

| Field | Meaning |
| --- | --- |
| `id` | Note resource id. |
| `target.kind`, `target.id` | The target is `medical` plus an episode id, or `alert` plus a raw-alert id. |
| `patientId` | Ovok Patient id, or `null` when unavailable. |
| `text` | Note text. |
| `author.practitionerId`, `author.name` | Author identity and display name; either may be `null`. |
| `createdAt`, `updatedAt` | Timestamps; either may be `null`. |

### `GET /v1/signals/alerts/:episodeId/notes`

Lists notes attached to an episode, newest first. This includes notes written on raw alerts that belong to the episode; those notes retain `target.kind: alert` and their raw-alert id.

| Requirement or result | Details |
| --- | --- |
| Access policy | `signals_alerts:read` and read access to the episode's Patient |
| Success | `200` with `total` and `resources` |
| `404` | Episode is missing, outside the project, or its Patient is not readable. |

```bash
curl --request GET \
  --url 'https://api.sandbox.ovok.com/v1/signals/alerts/0b6f8c1e-2a4d-4e7b-9c3f-1d5e8a7b6c4d/notes' \
  --header "Authorization: Bearer ${OVOK_TOKEN}"
```

### `POST /v1/signals/alerts/:episodeId/notes`

Adds a note to an episode. Only a practitioner can write a note. The route author comes from the bearer token; do not send an author field.

| Input or result | Details |
| --- | --- |
| Access policy | `signals_alerts:update` |
| Patient access | Read access to the episode's Patient; this note operation does not require Patient update. |
| Body | `{ "text": "..." }`; trimmed text must contain 1–2,000 characters. |
| Success | `201` with the saved note. |
| `403` | Missing capability or caller is not a practitioner. |
| `404` | Episode is missing, outside the project, or its Patient is not readable. |
| `422` | `text` is empty or exceeds 2,000 characters. |

```bash
curl --request POST \
  --url 'https://api.sandbox.ovok.com/v1/signals/alerts/0b6f8c1e-2a4d-4e7b-9c3f-1d5e8a7b6c4d/notes' \
  --header "Authorization: Bearer ${OVOK_TOKEN}" \
  --header 'Content-Type: application/json' \
  --data '{ "text": "Checked on the resident; resting." }'
```

### `GET /v1/signals/raw-alerts/:alertId/notes`

Lists notes on one raw alert, newest first. This route works whether or not episode alerts are enabled.

| Requirement or result | Details |
| --- | --- |
| Access policy | `signals_alerts:read` and read access to the alert's Patient |
| Success | `200` with `total` and `resources` |
| `404` | Alert is missing, outside the project, or its Patient is not readable. |

```bash
curl --request GET \
  --url 'https://api.sandbox.ovok.com/v1/signals/raw-alerts/7c2e9a4b-1f3d-4b8e-a6c5-2d9f0e1b3a7c/notes' \
  --header "Authorization: Bearer ${OVOK_TOKEN}"
```

### `POST /v1/signals/raw-alerts/:alertId/notes`

Adds a practitioner note to one raw alert. The body and text limits match the episode-note route. If the alert belongs to an episode, Ovok also includes the note in that episode's note list and count. The episode association is decided when the note is created.

| Requirement or result | Details |
| --- | --- |
| Access policy | `signals_alerts:update` |
| Patient access | Read access to the alert's Patient; Patient update is not required for this note operation. |
| Body | `{ "text": "..." }`; trimmed text must contain 1–2,000 characters. |
| Success | `201` with the saved note. |
| `403` | Missing capability or caller is not a practitioner. |
| `404` | Alert is missing, outside the project, or its Patient is not readable. |
| `422` | `text` is empty or exceeds 2,000 characters. |

```bash
curl --request POST \
  --url 'https://api.sandbox.ovok.com/v1/signals/raw-alerts/7c2e9a4b-1f3d-4b8e-a6c5-2d9f0e1b3a7c/notes' \
  --header "Authorization: Bearer ${OVOK_TOKEN}" \
  --header 'Content-Type: application/json' \
  --data '{ "text": "Sensor was repositioned." }'
```

### `PUT /v1/signals/notes/:noteId` and `PATCH /v1/signals/notes/:noteId`

Both methods replace the note's text; `PATCH` does not partially update other fields. Only the author can edit the note, and only a practitioner can write notes.

| Requirement or result | Details |
| --- | --- |
| Access policy | `signals_alerts:update` |
| Body | `{ "text": "..." }`; trimmed text must contain 1–2,000 characters. |
| Success | `200` with the updated note. |
| `403` | Missing capability, caller is not a practitioner, or caller is not the note's author. |
| `404` | Note does not exist in this project. |
| `409` | Note changed during the write. Reload it and retry. |
| `422` | Invalid or too-long text. |

```bash
curl --request PATCH \
  --url 'https://api.sandbox.ovok.com/v1/signals/notes/3f1c2b7e-8d4a-4c1e-9b2f-6a7d5e4c3b21' \
  --header "Authorization: Bearer ${OVOK_TOKEN}" \
  --header 'Content-Type: application/json' \
  --data '{ "text": "Sensor was repositioned at 02:10." }'
```

Use `PUT` when your client convention expects full replacement and `PATCH` when it expects a partial update. The API changes only `text` in either case.

### `DELETE /v1/signals/notes/:noteId`

Deletes a note from the active note feed. Only the author can delete it, and the caller must be a practitioner with `signals_alerts:update`.

| Result | Details |
| --- | --- |
| Success | `204 No Content`; no response body. The note is marked entered-in-error so its clinical history is retained, then excluded from note lists and counts. |
| `403` | Missing capability, caller is not a practitioner, or caller is not the author. |
| `404` | Note does not exist in this project. |
| `409` | Note changed during the write. Reload it and retry. |

```bash
curl --request DELETE \
  --url 'https://api.sandbox.ovok.com/v1/signals/notes/3f1c2b7e-8d4a-4c1e-9b2f-6a7d5e4c3b21' \
  --header "Authorization: Bearer ${OVOK_TOKEN}"
```

## Read or change project Signals settings

### `GET /v1/signals/settings`

Reads the settings that apply to the caller's project. This can be the project's own Signals tenant or a tenant shared with other projects.

| Requirement or result | Details |
| --- | --- |
| Access policy | `signals_config:read` |
| Success | `200` with `tenant` and `settings` |
| `tenant` | `project` when the project has its own tenant; `shared` when settings are shared across projects. |

The `settings` object contains:

| Field | Meaning |
| --- | --- |
| `episodicAlerts` | Whether Signals alert episodes are enabled. An absent switch is read as `false`. |
| `synchronousMode` | The tenant's operational synchronous-mode flag. Changing it requires Super Admin. |
| `throttleLimit` | `null` means use the Signals default; `0` means no throttle limit; a positive integer is the configured limit. |

```bash
curl --request GET \
  --url 'https://api.sandbox.ovok.com/v1/signals/settings' \
  --header "Authorization: Bearer ${OVOK_TOKEN}"
```

### `PATCH /v1/signals/settings`

Changes settings only for the project's own Signals tenant. Send only the fields to change; other fields remain as they were. A project on a shared tenant cannot update settings here because the change would affect every project sharing it.

| Body field | Accepted value | Authorization or effect |
| --- | --- | --- |
| `episodicAlerts` | Boolean | Project admin plus `signals_config:update`. Turning it off while it is on disarms episodes and requires `signals_silence:update` and a non-empty `reason`. |
| `synchronousMode` | Boolean | Super Admin only, as an operational setting. |
| `throttleLimit` | Integer `>= 0` or `null` | Super Admin only. `null` restores the Signals default; `0` removes throttling. A change considered a reduction requires `signals_silence:update` and a reason. Because the Signals default is not known to Ovok, moving to or from `null` is treated as a reduction; a non-zero limit is also treated as a reduction from `0`. |
| `reason` | Optional string, maximum 1,000 characters | Required and non-empty for a disarming change; recorded with the audit event. |

At least one setting field must be present. A request containing only `reason` is rejected. A person profile is also required for the audit record; a ClientApplication does not qualify.

```bash
curl --request PATCH \
  --url 'https://api.sandbox.ovok.com/v1/signals/settings' \
  --header "Authorization: Bearer ${OVOK_TOKEN}" \
  --header 'Content-Type: application/json' \
  --data '{ "episodicAlerts": true }'
```

The response has the same shape as `GET /v1/signals/settings`, with the values Signals saved. Ovok records the before-and-after settings on the Project. If the audit write fails, Ovok attempts to restore the previous settings.

| Status | Meaning |
| --- | --- |
| `403` | Missing `signals_config:update`, not a project admin, missing person profile, or attempting a Super Admin-only change. |
| `409 signals_shared_tenant` | This project shares its Signals tenant and cannot change tenant-level settings. |
| `409` | Another settings write for the project is in progress. Retry after it completes. |
| `422` | No setting was supplied, an unknown field/value was sent, or a disarming change omitted its reason. |
| `503 signals_audit_failed` | Prior settings were restored; retrying is safe. |
| `503 signals_undo_failed` | The change remains but could not be rolled back after audit failure; operator follow-up is required. |
| `503 signals_unavailable` | Signals could not be reached or returned an unusable response. |

## Save an Ovok patient threshold and optionally push it to Signals

### `PUT /fhir/R4/Patient/:id/threshold`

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

## Route index

| Operation | Method and path |
| --- | --- |
| Create Patient and enroll | `POST /fhir/R4/Patient?withSignals=true` |
| Enable Signals for an existing Patient | `POST /fhir/R4/Patient/:id/$enable-signals` |
| Read a Patient's Signals bands | `GET /v1/signals/patients/:patientId/thresholds` |
| Set one Signals band | `PUT /v1/signals/patients/:patientId/thresholds/:code` |
| Remove one Signals band | `DELETE /v1/signals/patients/:patientId/thresholds/:code` |
| List alert episodes | `GET /v1/signals/alerts` |
| Read an episode | `GET /v1/signals/alerts/:episodeId` |
| Acknowledge an episode | `POST /v1/signals/alerts/:episodeId/ack` |
| List raw alerts | `GET /v1/signals/raw-alerts` |
| Read a raw alert | `GET /v1/signals/raw-alerts/:alertId` |
| Acknowledge a raw alert | `POST /v1/signals/raw-alerts/:alertId/ack` |
| List episode notes | `GET /v1/signals/alerts/:episodeId/notes` |
| Add an episode note | `POST /v1/signals/alerts/:episodeId/notes` |
| List raw-alert notes | `GET /v1/signals/raw-alerts/:alertId/notes` |
| Add a raw-alert note | `POST /v1/signals/raw-alerts/:alertId/notes` |
| Replace a note | `PUT /v1/signals/notes/:noteId` |
| Edit a note | `PATCH /v1/signals/notes/:noteId` |
| Delete a note | `DELETE /v1/signals/notes/:noteId` |
| Read project settings | `GET /v1/signals/settings` |
| Change project settings | `PATCH /v1/signals/settings` |
| Save Ovok threshold config and optionally push | `PUT /fhir/R4/Patient/:id/threshold?updateOnSignals=true` |

## Related

- [Signals](/signals) — intended purpose, MDR status, and the boundary for your application
- [Signals route policies](/access-policies/signals) — exact custom capability rows and Patient access rules
- [FHIR resources](/api/fhir/r4) — FHIR resource API reference
- [FHIR Basics](/fhir-basics)
