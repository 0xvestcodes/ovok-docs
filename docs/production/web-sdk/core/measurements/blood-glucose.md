# Blood glucose

Use this category for a numeric blood-glucose reading.

## Support in @ovok/core

- **Category key:** <code>bloodGlucose</code> (<code>blood-glucose</code>)
- **Read:** Supported through the observation mapping.
- **Save:** Supported through the typed measurement save workflow.

The category key selects a measurement shape. It does not determine the patient, time range, or source device. For the shared React query and save behavior, see [Measurements and health data](../measurements-and-health-data.md).

## Data shape

The base measurement requires <code>measurementTypeKey</code>. Fields marked optional can be omitted when the source did not provide a value.

| Field | Type | Unit or meaning | Read and save behavior |
| --- | --- | --- | --- |
| <code>bloodGlucose</code> | <code>number</code> (optional) | mg/dL | Mapped to a blood-glucose Observation. Saved to one decimal place. |

### Value handling

Supply the value in mg/dL. The SDK does not convert from mmol/L. On save, it rounds to one decimal place; reading maps the Observation quantity back to <code>bloodGlucose</code>.

A missing value is not written as a numeric reading. Validate that the reading exists before offering a save action.

## Read this category

Select <code>MeasurementTypeKey.bloodGlucose</code> in the <code>types</code> array. The mapper returns one measurement for each matching reading group; use the original <code>observations</code> if the screen needs resource metadata or effective time.

Use <code>useObservations()</code> in a client-side component below <code>OvokProvider</code>. It returns mapped <code>measurements</code>, original <code>observations</code>, <code>loading</code>, and <code>error</code>. The [hook reference](../hooks/use-observations.md) describes its filters and state.

## Save this category

Use <code>bloodGlucose</code> for the value. Set <code>effectiveDateTime</code> on the save request when the reading time is known; otherwise the SDK uses the current time.

Pass the measurement to <code>OvokClient.saveMeasurement()</code> or, in React, the function returned by <code>useSaveMeasurement()</code>. Common request fields such as <code>patientId</code> and <code>device</code> are described in the [measurement overview](../measurements-and-health-data.md#save-measurements).

### Example

This example uses the configured <code>OvokClient</code> from the [get started guide](../getting-started.mdx). Supply values in the units listed above.

~~~ts
import { MeasurementTypeKey } from '@ovok/core';

// client is the configured OvokClient for the signed-in user.
async function saveBloodGlucose() {
  return client.saveMeasurement({
    measurement: {
      measurementTypeKey: MeasurementTypeKey.bloodGlucose,
      bloodGlucose: 98.6,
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
