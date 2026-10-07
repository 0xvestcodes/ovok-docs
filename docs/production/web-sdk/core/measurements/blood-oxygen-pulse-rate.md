# Blood oxygen and pulse rate

Use this category for oxygen saturation and pulse rate recorded together.

## Support in @ovok/core

- **Category key:** <code>bloodOxygenPulseRate</code> (<code>blood-oxygen-pulse-rate</code>)
- **Read:** Supported through the observation mapping.
- **Save:** Supported through the typed measurement save workflow.

The category key selects a measurement shape. It does not determine the patient, time range, or source device. For the shared React query and save behavior, see [Measurements and health data](../measurements-and-health-data.md).

## Data shape

The base measurement requires <code>measurementTypeKey</code>. Fields marked optional can be omitted when the source did not provide a value.

| Field | Type | Unit or meaning | Read and save behavior |
| --- | --- | --- | --- |
| <code>bloodOxygen</code> | <code>number</code> (optional) | percent (%) | Mapped and saved as oxygen saturation; whole-number precision. |
| <code>pulseRate</code> | <code>number</code> (optional) | bpm | Mapped and saved as heart rate; whole-number precision. |
| <code>rrInterval</code> | <code>number</code> (optional) | Not specified by this measurement mapping | Declared in the public type, but not currently saved or returned by the observation mapper. |
| <code>perfusionIndex</code> | <code>number</code> (optional) | Not specified by this measurement mapping | Declared in the public type, but not currently saved or returned by the observation mapper. |

### Mapped values

The read and save workflows currently handle <code>bloodOxygen</code> and <code>pulseRate</code>. The other two fields are present in the type but are not serialized by the measurement service. Keep the original Observation resources when the app needs additional source details.

Supply oxygen saturation as a percentage, such as <code>97</code>, and pulse rate in bpm. The SDK does not convert a fraction such as <code>0.97</code> to a percentage on direct saves.

## Read this category

Select <code>MeasurementTypeKey.bloodOxygenPulseRate</code>. Returned measurements include the mapped saturation and pulse-rate values when present; <code>rrInterval</code> and <code>perfusionIndex</code> are not populated by this mapper.

Use <code>useObservations()</code> in a client-side component below <code>OvokProvider</code>. It returns mapped <code>measurements</code>, original <code>observations</code>, <code>loading</code>, and <code>error</code>. The [hook reference](../hooks/use-observations.md) describes its filters and state.

## Save this category

Pass the values using percent and bpm. Set <code>effectiveDateTime</code> on the request when the reading time is known.

Pass the measurement to <code>OvokClient.saveMeasurement()</code> or, in React, the function returned by <code>useSaveMeasurement()</code>. Common request fields such as <code>patientId</code> and <code>device</code> are described in the [measurement overview](../measurements-and-health-data.md#save-measurements).

### Example

This example uses the configured <code>OvokClient</code> from the [get started guide](../getting-started.mdx). Supply values in the units listed above.

~~~ts
import { MeasurementTypeKey } from '@ovok/core';

async function saveOxygenAndPulse() {
  return client.saveMeasurement({
    measurement: {
      measurementTypeKey: MeasurementTypeKey.bloodOxygenPulseRate,
      bloodOxygen: 97,
      pulseRate: 68,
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
