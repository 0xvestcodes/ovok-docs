# Uric acid legacy key

This deprecated key is retained for compatibility. Its payload is the same urine-strip analyte measurement used by urine analysis; it does not represent a standalone serum uric-acid value.

## Support in @ovok/core

- **Category key:** <code>uricAcid</code> (<code>uric-acid</code>)
- **Read:** Supported through the observation mapping.
- **Save:** Supported through the typed measurement save workflow.

The category key selects a measurement shape. It does not determine the patient, time range, or source device. For the shared React query and save behavior, see [Measurements and health data](../measurements-and-health-data.md).

## Data shape

The base measurement requires <code>measurementTypeKey</code>. Fields marked optional can be omitted when the source did not provide a value.

| Field | Type | Unit or meaning | Read and save behavior |
| --- | --- | --- | --- |
| <code>uro</code>, <code>bil</code>, <code>ket</code>, <code>glu</code>, <code>pro</code>, <code>ph</code>, <code>bld</code>, <code>nit</code>, <code>leu</code>, <code>sg</code>, <code>vc</code> | Optional <code>number</code> values | Same analytes and units as [urine analysis](urine-analysis.md) | Uses the urine-analysis save and read behavior. |
| <code>urineValues</code> | Array of coded values (required) | FHIR CodeableConcept plus an optional string value | Required by the shared urine-analysis type; numeric fields drive saves. |
| <code>recordedAt</code> | <code>Date</code> (optional) | Strip recording time | Used as the effective time when valid. |

### Deprecation and migration

The key is deprecated in the SDK type. It is registered to the same service and mapper as <code>urineAnalysis</code>, and its payload contains urine-strip analytes. It does not save or read a separate blood uric-acid measurement. Use the [urine analysis category](urine-analysis.md) for new code.

The numeric analyte fields, their units and codes, required <code>urineValues</code> array, and optional <code>recordedAt</code> field are documented in the [urine analysis field reference](urine-analysis.md#data-shape).

## Read this category

The legacy key is mapped to the same urine observations as <code>MeasurementTypeKey.urineAnalysis</code>. Prefer the current key in new queries. The returned values use the shared urine-analyte shape.

Use <code>useObservations()</code> in a client-side component below <code>OvokProvider</code>. It returns mapped <code>measurements</code>, original <code>observations</code>, <code>loading</code>, and <code>error</code>. The [hook reference](../hooks/use-observations.md) describes its filters and state.

## Save this category

For compatibility, saves using this key follow the urine-analysis workflow. Migrate the discriminator to <code>MeasurementTypeKey.urineAnalysis</code> without changing the urine-analyte fields. Do not use this key for a serum uric-acid result.

Pass the measurement to <code>OvokClient.saveMeasurement()</code> or, in React, the function returned by <code>useSaveMeasurement()</code>. Common request fields such as <code>patientId</code> and <code>device</code> are described in the [measurement overview](../measurements-and-health-data.md#save-measurements).

### Example

This example uses the configured <code>OvokClient</code> from the [get started guide](../getting-started.mdx). Supply values in the units listed above.

~~~ts
import { MeasurementTypeKey } from '@ovok/core';

// Migrate the old discriminator to the current urine-analysis category.
async function saveUrineAnalysis() {
  return client.saveMeasurement({
    measurement: {
      measurementTypeKey: MeasurementTypeKey.urineAnalysis,
      ph: 6,
      urineValues: [],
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
