# Heart rate

Use this category for a numeric heart-rate reading.

## Support in @ovok/core

- **Category key:** <code>heartRate</code> (<code>heart-rate</code>)
- **Read:** Supported through the observation mapping.
- **Save:** Supported through the typed measurement save workflow.

The category key selects a measurement shape. It does not determine the patient, time range, or source device. For the shared React query and save behavior, see [Measurements and health data](../measurements-and-health-data.md).

## Data shape

The base measurement requires <code>measurementTypeKey</code>. Fields marked optional can be omitted when the source did not provide a value.

| Field | Type | Unit or meaning | Read and save behavior |
| --- | --- | --- | --- |
| <code>heartRate</code> | <code>number</code> (optional) | bpm | Mapped and saved as heart rate; whole-number precision. |

### Value handling

Supply the value in beats per minute. The SDK rounds saved values to a whole number and maps numeric Observation quantities back to <code>heartRate</code>. It does not calculate a rate from waveform samples.

## Read this category

Select <code>MeasurementTypeKey.heartRate</code>. Returned measurements contain <code>heartRate</code> when a matching heart-rate Observation is present.

Use <code>useObservations()</code> in a client-side component below <code>OvokProvider</code>. It returns mapped <code>measurements</code>, original <code>observations</code>, <code>loading</code>, and <code>error</code>. The [hook reference](../hooks/use-observations.md) describes its filters and state.

## Save this category

Supply <code>heartRate</code> in bpm and use request-level <code>effectiveDateTime</code> for the time of the reading.

Pass the measurement to <code>OvokClient.saveMeasurement()</code> or, in React, the function returned by <code>useSaveMeasurement()</code>. Common request fields such as <code>patientId</code> and <code>device</code> are described in the [measurement overview](../measurements-and-health-data.md#save-measurements).

### Example

This example uses the configured <code>OvokClient</code> from the [get started guide](../getting-started.mdx). Supply values in the units listed above.

~~~ts
import { MeasurementTypeKey } from '@ovok/core';

async function saveHeartRate() {
  return client.saveMeasurement({
    measurement: {
      measurementTypeKey: MeasurementTypeKey.heartRate,
      heartRate: 72,
    },
    effectiveDateTime: new Date(),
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
