# Body weight

Use this category for a body-weight reading.

## Support in @ovok/core

- **Category key:** <code>bodyWeight</code> (<code>body-weight</code>)
- **Read:** Supported through the observation mapping.
- **Save:** Supported through the typed measurement save workflow.

The category key selects a measurement shape. It does not determine the patient, time range, or source device. For the shared React query and save behavior, see [Measurements and health data](../measurements-and-health-data.md).

## Data shape

The base measurement requires <code>measurementTypeKey</code>. Fields marked optional can be omitted when the source did not provide a value.

| Field | Type | Unit or meaning | Read and save behavior |
| --- | --- | --- | --- |
| <code>bodyWeight</code> | <code>number</code> (optional) | kg | Mapped and saved as body weight; two decimal places on save. |
| <code>timestamp</code> | <code>number</code> (optional) | Numeric timestamp; unit is not declared | Present in the type but not consumed by the save mapper. Set request-level <code>effectiveDateTime</code> for the observation time. |

### Time and units

Supply <code>bodyWeight</code> in kilograms. The SDK does not convert pounds to kilograms. The type’s <code>timestamp</code> field is not used to set the saved Observation time; pass <code>effectiveDateTime</code> in the save request instead.

The read mapper returns the numeric weight. Use the original Observation in <code>observations</code> to access its effective date and other FHIR metadata.

## Read this category

Select <code>MeasurementTypeKey.bodyWeight</code>. The mapper returns <code>bodyWeight</code>; use the raw Observation resource for its recorded time.

Use <code>useObservations()</code> in a client-side component below <code>OvokProvider</code>. It returns mapped <code>measurements</code>, original <code>observations</code>, <code>loading</code>, and <code>error</code>. The [hook reference](../hooks/use-observations.md) describes its filters and state.

## Save this category

Supply weight in kilograms. Use request-level <code>effectiveDateTime</code> for when it was measured; do not rely on the measurement-level <code>timestamp</code> field to set that date.

Pass the measurement to <code>OvokClient.saveMeasurement()</code> or, in React, the function returned by <code>useSaveMeasurement()</code>. Common request fields such as <code>patientId</code> and <code>device</code> are described in the [measurement overview](../measurements-and-health-data.md#save-measurements).

### Example

This example uses the configured <code>OvokClient</code> from the [get started guide](../getting-started.mdx). Supply values in the units listed above.

~~~ts
import { MeasurementTypeKey } from '@ovok/core';

async function saveBodyWeight() {
  return client.saveMeasurement({
    measurement: {
      measurementTypeKey: MeasurementTypeKey.bodyWeight,
      bodyWeight: 72.45,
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
