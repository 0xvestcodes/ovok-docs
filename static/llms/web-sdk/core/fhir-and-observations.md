---
title: FHIR and observations
description: Use FHIR resource methods and typed measurement services to create and query clinical observations.
---

# FHIR and observations

Ovok stores clinical records as FHIR resources. The React SDK gives you both the general FHIR resource interface and typed helpers for common measurement workflows.

Use [FHIR basics](https://docs.ovok.com/fhir-basics) to learn Resources, References, identifiers, terminology, and coding. Use the [FHIR R4 resource reference](https://docs.ovok.com/api/fhir/r4) for route operations and element details. The SDK's helpers use server-supported FHIR behavior; they do not replace a FHIR contract.

## Pick the right write path

| You have… | Use… | Result |
| --- | --- | --- |
| A measurement value in the SDK's typed shape | `saveMeasurement()` | The SDK generates one or more Observation resources and sends them in a transaction. |
| Complete Observation resources already built by your application | `saveObservations()` | The SDK links related observations and performs conditional transaction creates. |
| A resource or search workflow outside measurement helpers | Standard FHIR client methods | Work with FHIR resource types directly using their standard resource shape. |
| A reading captured without connectivity | The optional offline queue | Store a durable queue entry and flush it when the host application detects connectivity or resume. |

## Save a typed measurement

```ts
import { MeasurementTypeKey } from '@ovok/core';

const result = await client.saveMeasurement({
  patientId: 'patient-id',
  effectiveDateTime: new Date(),
  device: {
    reference: 'Device/device-id',
    display: 'Home blood-pressure monitor',
  },
  measurement: {
    measurementTypeKey: MeasurementTypeKey.bloodPressure,
    systolic: 128,
    diastolic: 82,
    pulse: 68,
  },
});

if (result.status === 'saved') {
  // The server accepted the FHIR transaction.
} else {
  // The durable offline queue accepted the entry for later delivery.
  console.info(result.queueId);
}
```

The example shows the shape of a call; use your installed declarations for the exact measurement type fields. When `patientId` is omitted, the SDK resolves the current profile and uses its resource reference. For an application that captures readings for a clinician-managed patient, pass the intended patient explicitly and let the server verify access.

## Supported measurement types

The exported `MeasurementTypeKey` enum currently includes:

| Type | Meaning |
| --- | --- |
| `bloodPressure` | Systolic and diastolic pressure, with optional pulse values |
| `bloodGlucose` | Blood glucose readings |
| `ecg` | ECG waveform or ECG-derived record |
| `bloodOxygenPulseRate` | Oxygen saturation and pulse-rate data |
| `bodyWeight` | Body weight |
| `temperature` | Body temperature |
| `heartRate`, `heartRateVariability`, `restingHeartRate`, `walkingHeartRateAverage` | Heart-rate measures and derived metrics |
| `respiratoryRate`, `respiratoryTherapy` | Respiratory rate and therapy data |
| `stepCount`, `vo2Max` | Activity and fitness measures |
| `urineAnalysis`, `uricAcid` | Urine analytes and uric-acid measurements; `uricAcid` is deprecated in favor of `urineAnalysis` |
| `lipidPanel`, `spirometryPanel` | Multi-component lab or lung-function results |
| `babySleep`, `cosinussMultiParam` | Specialized sleep and multi-parameter readings |
| `symptomQuestionnaire`, `photoUpload` | Questionnaire-linked symptom and image workflows |

The enum describes SDK measurement categories. The corresponding FHIR Observation coding and value structure depend on the measurement service. Do not send a category as if it were a code system value.

## Transaction behavior and safe retries

`saveMeasurement()` builds the Observation resources and delegates to `saveObservations()`. Related records are written in a FHIR transaction. The SDK uses conditional creates and stable identifiers to make a repeated submission safe against duplicate readings when the backend supports that request.

The response is a discriminated union:

- `{ status: 'saved', response }` means the transaction response arrived.
- `{ status: 'queued', queueId }` means the offline queue took responsibility for a later attempt; it is not yet a server-confirmed save.

Do not show a queued reading as “synced.” Keep a pending state until the flush result confirms success. See [Offline measurements](./offline-measurements.mdx) for persistence and retry handling.

## Read measurements

Use `getLatestObservationsByCodes()` for a code-based last-observation query, or use patient-oriented methods such as `getPatientLatestObservations()` and `listPatientMeasurementHistory()` when you need a product-shaped view.

```ts
const latest = await client.getLatestObservationsByCodes({
  patientId: 'patient-id',
  codes: ['8867-4', '9279-1'],
});
```

The response contains FHIR Observation resources. Values can appear in quantities, components, sampled data, or coded values; render based on the actual profile and coding rather than assuming every Observation has `valueQuantity`.

## Device provenance and ingestion

The optional `device` input associates a measurement with a FHIR Device reference. This describes provenance; it does not connect to the device or ingest its Bluetooth data. Sensor readings enter through the configured platform ingestion path, such as [OVOK IoT](https://docs.ovok.com/data-ingestion/ovok-iot-service). The Mobile SDK covers in-app Bluetooth device workflows.

For alert workflows, submit supported clinical data through the documented Ovok path and read the current [Signals forwarding behavior](https://docs.ovok.com/signals/connected-ovok). Do not infer which measurements are eligible from the measurement enum.
