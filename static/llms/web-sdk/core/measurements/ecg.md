# ECG

Use this category for an ECG recording, its sampled waveform, and optional associated values.

## Support in @ovok/core

- **Category key:** <code>ecg</code> (<code>ecg</code>)
- **Read:** Supported through the observation mapping.
- **Save:** Supported through the typed measurement save workflow.

The category key selects a measurement shape. It does not determine the patient, time range, or source device. For the shared React query and save behavior, see [Measurements and health data](../measurements-and-health-data.md).

## Data shape

The base measurement requires <code>measurementTypeKey</code>. Fields marked optional can be omitted when the source did not provide a value.

| Field | Type | Unit or meaning | Read and save behavior |
| --- | --- | --- | --- |
| <code>diagramPoints</code> | <code>number[]</code> (optional) | mV samples | Saved as sampled data. The SDK creates timestamped segments for long recordings and joins related observations when reading. |
| <code>heartRate</code> | <code>number</code> (optional) | bpm | Mapped to and from a separate heart-rate Observation. |
| <code>diagnosticResult</code> | <code>EcgDiagnosticFlag</code> (optional) | Source-provided label | Saved as an interpretation label when a waveform is present; read from the recording Observation. |
| <code>duration</code> | <code>number</code> (optional) | seconds | Used with waveform samples to calculate sample timing and the recorded duration. |
| <code>recordedAt</code> | <code>Date</code> (optional) | Recording start time | Used as the recording timestamp. An invalid or missing date falls back to the current time. |

### Diagnostic flags

The enum values and strings are:

| Enum value | Stored string |
| --- | --- |
| <code>REGULAR</code> | Regular |
| <code>POOR_WAVEFORM</code> | Poor Waveform |
| <code>LEAD_OFF</code> | Lead Off |
| <code>HIGH_HR</code> | High HR |
| <code>LOW_HR</code> | Low HR |
| <code>RR_IRREGULAR</code> | Irregular RR |
| <code>PVC</code> | PVC |
| <code>CARDIAC_ARREST</code> | Cardiac Arrest |
| <code>ATRIAL_FIBRILLATION</code> | AFIB |
| <code>QRS_WIDE</code> | QRS Wide |
| <code>QTC_LONG</code> | QRS Long |
| <code>QTC_SHORT</code> | QRS Short |
| <code>ERROR</code> | ERROR |

These are supplied or stored labels, not clinical interpretation by the SDK. Display them as source results and apply your product’s own review workflow.

### Waveform behavior

Provide device-captured waveform values in millivolts and a positive duration in seconds when known. The SDK uses the duration and point count to calculate sample spacing. Without a positive duration, it uses its fallback sample period. A diagnostic label and duration are attached to the waveform recording; a heart-rate-only save does not create a waveform recording.

## Read this category

Select <code>MeasurementTypeKey.ecg</code> to map recording observations back to an <code>EcgMeasurement</code>. Related waveform segments are grouped into one result. The mapped values include waveform points, heart rate, diagnostic label, duration, and recording time where present.

Use <code>useObservations()</code> in a client-side component below <code>OvokProvider</code>. It returns mapped <code>measurements</code>, original <code>observations</code>, <code>loading</code>, and <code>error</code>. The [hook reference](../hooks/use-observations.md) describes its filters and state.

## Save this category

Use <code>diagramPoints</code> for the sampled trace, <code>duration</code> for its length, and <code>recordedAt</code> for when recording started. The SDK may split long recordings into multiple linked observations. It does not analyze the trace or validate a diagnosis.

Pass the measurement to <code>OvokClient.saveMeasurement()</code> or, in React, the function returned by <code>useSaveMeasurement()</code>. Common request fields such as <code>patientId</code> and <code>device</code> are described in the [measurement overview](../measurements-and-health-data.md#save-measurements).

### Example

This example uses the configured <code>OvokClient</code> from the [get started guide](../getting-started.mdx). Supply values in the units listed above.

~~~ts
import { EcgDiagnosticFlag, MeasurementTypeKey } from '@ovok/core';

async function saveEcgRecording() {
  return client.saveMeasurement({
    measurement: {
      measurementTypeKey: MeasurementTypeKey.ecg,
      heartRate: 72,
      diagramPoints: [0.01, 0.03, 0.02, -0.01], // Illustrative values only.
      diagnosticResult: EcgDiagnosticFlag.REGULAR,
      duration: 10,
      recordedAt: new Date(),
    },
  });
}
~~~

When offline queueing is enabled, inspect the returned <code>status</code>. A <code>queued</code> result means the measurement is pending until the queue is flushed; it is not a completed server save.

## Related pages

- [Measurements and health data](../measurements-and-health-data.md)
- [useObservations](../hooks/use-observations.md)
- [useSaveMeasurement](../hooks/use-save-measurement.md)
- [FHIR Observation resource](https://docs.ovok.com/api/fhir/r4/observation)
- [Data ingestion](https://docs.ovok.com/data-ingestion)
