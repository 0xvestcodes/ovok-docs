# Step count

Use this category for a step total, optionally scoped to a time interval.

## Support in @ovok/core

- **Category key:** <code>stepCount</code> (<code>step-count</code>)
- **Read:** Supported through the observation mapping.
- **Save:** Supported through the typed measurement save workflow.

The category key selects a measurement shape. It does not determine the patient, time range, or source device. For the shared React query and save behavior, see [Measurements and health data](../measurements-and-health-data.md).

## Data shape

The base measurement requires <code>measurementTypeKey</code>. Fields marked optional can be omitted when the source did not provide a value.

| Field | Type | Unit or meaning | Read and save behavior |
| --- | --- | --- | --- |
| <code>stepCount</code> | <code>number</code> (optional) | steps | Mapped and saved as a whole-number count. |
| <code>start</code> | <code>Date</code> (optional) | Interval start | Used with <code>end</code> to set the saved effective period. |
| <code>end</code> | <code>Date</code> (optional) | Interval end | Used with <code>start</code> to set the saved effective period. |

### Interval behavior

Pass both <code>start</code> and <code>end</code> to save an interval. If either bound is missing and request-level <code>effectiveDateTime</code> is not supplied, the save uses a single effective date: the supplied bound or the current time. When the source Observation has an effective period, the read mapper returns both bounds as JavaScript Dates.

The step value is a count, not a rate. The SDK does not aggregate multiple observations into a daily total.

## Read this category

Select <code>MeasurementTypeKey.stepCount</code>. The mapper returns the count and any period bounds present on the matching Observation.

Use <code>useObservations()</code> in a client-side component below <code>OvokProvider</code>. It returns mapped <code>measurements</code>, original <code>observations</code>, <code>loading</code>, and <code>error</code>. The [hook reference](../hooks/use-observations.md) describes its filters and state.

## Save this category

Use both interval dates when the step total covers a period. This category's service uses the bounds on the measurement itself to form the Observation effective period.

Pass the measurement to <code>OvokClient.saveMeasurement()</code> or, in React, the function returned by <code>useSaveMeasurement()</code>. Common request fields such as <code>patientId</code> and <code>device</code> are described in the [measurement overview](../measurements-and-health-data.md#save-measurements).

### Example

This example uses the configured <code>OvokClient</code> from the [get started guide](../getting-started.mdx). Supply values in the units listed above.

~~~ts
import { MeasurementTypeKey } from '@ovok/core';

async function saveStepCount() {
  return client.saveMeasurement({
    measurement: {
      measurementTypeKey: MeasurementTypeKey.stepCount,
      stepCount: 8420,
      start: new Date('2026-10-07T00:00:00Z'),
      end: new Date('2026-10-07T23:59:59Z'),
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
