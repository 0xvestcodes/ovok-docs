# Urine analysis

Use this category for numeric urine-strip analytes. A strip can produce multiple Observation resources that share a recording time.

## Support in @ovok/core

- **Category key:** <code>urineAnalysis</code> (<code>urine-analysis</code>)
- **Read:** Supported through the observation mapping.
- **Save:** Supported through the typed measurement save workflow.

The category key selects a measurement shape. It does not determine the patient, time range, or source device. For the shared React query and save behavior, see [Measurements and health data](../measurements-and-health-data.md).

## Data shape

The base measurement requires <code>measurementTypeKey</code>. Fields marked optional can be omitted when the source did not provide a value.

| Field | Type | Unit or meaning | Read and save behavior |
| --- | --- | --- | --- |
| <code>uro</code> | <code>number</code> (optional) | Urobilinogen, mg/dL | Saved and mapped as an analyte Observation. |
| <code>bil</code> | <code>number</code> (optional) | Bilirubin, mg/dL | Saved and mapped as an analyte Observation. |
| <code>ket</code> | <code>number</code> (optional) | Ketones, mg/dL | Saved and mapped as an analyte Observation. |
| <code>glu</code> | <code>number</code> (optional) | Glucose, mg/dL | Saved and mapped as an analyte Observation. |
| <code>pro</code> | <code>number</code> (optional) | Protein, mg/dL | Saved and mapped as an analyte Observation. |
| <code>ph</code> | <code>number</code> (optional) | Urine pH, unitless | Saved and mapped as an analyte Observation. |
| <code>bld</code> | <code>number</code> (optional) | Hemoglobin, RBC/µL | Saved and mapped as an analyte Observation. |
| <code>nit</code> | <code>number</code> (optional) | Nitrite; qualitative label in unit metadata | The field is numeric in the type and is written as a numeric value. |
| <code>leu</code> | <code>number</code> (optional) | Leukocyte esterase, WBC/µL | Saved and mapped as an analyte Observation. |
| <code>sg</code> | <code>number</code> (optional) | Specific gravity, unitless | Saved and mapped as an analyte Observation. |
| <code>vc</code> | <code>number</code> (optional) | Ascorbate (vitamin C), mg/dL | Saved and mapped as an analyte Observation. |
| <code>urineValues</code> | Array of coded values (required) | FHIR CodeableConcept plus an optional string value | Required by the TypeScript shape. Numeric fields drive the current save output; this array is not used to create analyte observations. |
| <code>recordedAt</code> | <code>Date</code> (optional) | Strip recording time | Used as the effective time when it is a valid Date; otherwise the current time is used. |

### What is written

Each finite numeric analyte field supplied is saved as its own coded Observation. Omitted fields are not written. The exported <code>URINE_ANALYTE_DEFINITIONS</code> table provides the analyte keys, codes, names, and units used by the package.

### Analyte codes

These are the coded analytes used by the measurement mapping:

| Field | Analyte | LOINC code | Unit |
| --- | --- | --- | --- |
| <code>uro</code> | Urobilinogen | <code>50563-6</code> | mg/dL |
| <code>bld</code> | Hemoglobin | <code>50559-4</code> | RBC/µL |
| <code>bil</code> | Bilirubin | <code>53327-3</code> | mg/dL |
| <code>ket</code> | Ketones | <code>50557-8</code> | mg/dL |
| <code>glu</code> | Glucose | <code>53328-1</code> | mg/dL |
| <code>pro</code> | Protein | <code>50561-0</code> | mg/dL |
| <code>ph</code> | Urine pH | <code>50560-2</code> | Unitless |
| <code>nit</code> | Nitrite | <code>50558-6</code> | Qualitative label |
| <code>leu</code> | Leukocyte esterase | <code>60026-2</code> | WBC/µL |
| <code>sg</code> | Specific gravity | <code>53326-5</code> | Unitless |
| <code>vc</code> | Ascorbate (vitamin C) | <code>5768-7</code> | mg/dL |

<code>urineValues</code> is required by the public type, so include an array even when empty. The save workflow uses the numeric fields above and does not serialize arbitrary entries from <code>urineValues</code>. Keep the original FHIR observations if your app needs the complete coded resource representation.

### Interpretation

The SDK transports measured values. It does not classify a strip, interpret abnormal results, or provide a diagnosis. Show source labels and units, and keep clinical interpretation in an appropriately reviewed workflow.

## Read this category

Select <code>MeasurementTypeKey.urineAnalysis</code>, or use the dedicated <code>useUrineTests()</code> hook when no patient or date filters are needed. The mapper groups analyte observations by recording time and returns available numeric fields. The hook also returns the raw observations.

Use <code>useObservations()</code> in a client-side component below <code>OvokProvider</code>. It returns mapped <code>measurements</code>, original <code>observations</code>, <code>loading</code>, and <code>error</code>. The [hook reference](../hooks/use-observations.md) describes its filters and state.

## Save this category

Supply numeric analyte fields in their listed units and include <code>urineValues</code>. Use a valid <code>recordedAt</code> Date to preserve the strip time. The mapper does not interpret values or derive a result from missing fields.

Pass the measurement to <code>OvokClient.saveMeasurement()</code> or, in React, the function returned by <code>useSaveMeasurement()</code>. Common request fields such as <code>patientId</code> and <code>device</code> are described in the [measurement overview](../measurements-and-health-data.md#save-measurements).

### Example

This example uses the configured <code>OvokClient</code> from the [get started guide](../getting-started.mdx). Supply values in the units listed above.

~~~ts
import { MeasurementTypeKey } from '@ovok/core';

async function saveUrineAnalysis() {
  return client.saveMeasurement({
    measurement: {
      measurementTypeKey: MeasurementTypeKey.urineAnalysis,
      uro: 0.2,
      bil: 0,
      ket: 0,
      glu: 0,
      pro: 0,
      ph: 6,
      bld: 0,
      nit: 0,
      leu: 0,
      sg: 1.015,
      vc: 0,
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
