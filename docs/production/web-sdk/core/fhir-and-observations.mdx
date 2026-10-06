---
title: FHIR and observations
description: Use the inherited FHIR client and typed measurement helpers to work with clinical observations.
---

# FHIR and observations

Ovok stores clinical data as FHIR resources. `OvokClient` provides FHIR resource operations alongside Ovok-specific helpers for common workflows.

Start with [FHIR basics](https://docs.ovok.com/fhir-basics) for resources, references, identifiers, and coded values. Use the [FHIR R4 reference](https://docs.ovok.com/api/fhir/r4) for resource operations and the [FHIR elements reference](https://docs.ovok.com/fhir-elements) for element definitions.

## Save a measurement

The measurement API converts a typed measurement into FHIR `Observation` resources and saves them through a transaction:

```ts
import { MeasurementTypeKey } from '@ovok/core';

const result = await client.saveMeasurement({
  patientId: 'patient-id',
  measurement: {
    measurementTypeKey: MeasurementTypeKey.temperature,
    bodyTemp: 36.5,
  },
});

if (result.status === 'saved') {
  // The backend accepted the transaction bundle.
}
```

`saveObservations(observations)` is available when the app already has FHIR Observation resources. The write uses conditional creates with stable identifiers, so repeating an equivalent request does not create a duplicate. When an offline queue is enabled, the return value can be `queued`; see [offline measurements](./offline-measurements.mdx).

The SDK exports measurement types and services for blood pressure, blood glucose, pulse oximetry, temperature, weight, ECG, sleep, respiratory rate, step count, and other supported measurements. Use the exported TypeScript types rather than constructing vendor-specific payloads yourself.

## Read observations

The client exposes `getLatestObservationsByCodes()` for a resource-oriented read and patient helpers such as `getPatientLatestObservations()` for the patient API. These methods return FHIR resources from the backend; the SDK does not reinterpret clinical values or decide whether a result is clinically significant.

## Keep device ingestion separate

This SDK is not the transport for sensor-to-platform ingestion. Device readings enter Ovok through the configured ingestion path, including the [OVOK IoT service](https://docs.ovok.com/data-ingestion/ovok-iot-service) when that path applies. The SDK is for the application-facing APIs.

For alerts and thresholds, see [Signals](./signals.mdx). For end-to-end sample workflows, browse the [Ovok guides](https://docs.ovok.com/guides).
