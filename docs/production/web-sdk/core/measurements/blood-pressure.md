# Blood pressure

Use this category for a blood-pressure reading and any numeric values recorded with it.

## Support in @ovok/core

- **Category key:** <code>bloodPressure</code> (<code>blood-pressure</code>)
- **Read:** Supported through the observation mapping.
- **Save:** Supported through the typed measurement save workflow.

The category key selects a measurement shape. It does not determine the patient, time range, or source device. For the shared React query and save behavior, see [Measurements and health data](../measurements-and-health-data.md).

## Data shape

The base measurement requires <code>measurementTypeKey</code>. Fields marked optional can be omitted when the source did not provide a value.

| Field | Type | Unit or meaning | Read and save behavior |
| --- | --- | --- | --- |
| <code>systolic</code> | <code>number</code> (optional) | mmHg | Mapped and saved as a systolic reading; whole-number precision. |
| <code>diastolic</code> | <code>number</code> (optional) | mmHg | Mapped and saved as a diastolic reading; whole-number precision. |
| <code>meanArterialPressure</code> | <code>number</code> (optional) | mmHg | Device-reported value; saved to whole-number precision. The SDK does not derive it from systolic and diastolic values. |
| <code>heartRate</code> | <code>number</code> (optional) | beats per minute (bpm) | Mapped and saved with the blood-pressure observation group; whole-number precision. |
| <code>status</code> | <code>BloodPressureStates</code> (optional) | Device status label | Declared in the type, but not mapped to or from observations by the current save/read workflow. |

### Status labels

The public <code>BloodPressureStates</code> enum contains these labels:

| Enum value | Display string |
| --- | --- |
| <code>REGULAR</code> | Regular |
| <code>LOOSE_SLEEVE</code> | The sleeve is loose. Unable to analyze. |
| <code>DISTURB_DETECTED</code> | Disturb Detected. |
| <code>WEAK_SIGNAL</code> | Weak Signal. |
| <code>DEVICE_ERROR</code> | Unknown device error. |

These labels describe device status. The measurement observation mapping currently handles numeric values only, so supplying <code>status</code> does not persist it.

### Grouping and completeness

Each numeric field is optional. A reading can therefore contain only the values the source supplied. The mapper groups matching observations by their recorded time; keep the original observations when you need resource-level details.

## Read this category

Select <code>MeasurementTypeKey.bloodPressure</code>. The mapper returns the numeric systolic, diastolic, mean arterial pressure, and heart-rate values when their observations are present. It does not reconstruct <code>status</code>.

Use <code>useObservations()</code> in a client-side component below <code>OvokProvider</code>. It returns mapped <code>measurements</code>, original <code>observations</code>, <code>loading</code>, and <code>error</code>. The [hook reference](../hooks/use-observations.md) describes its filters and state.

## Save this category

Supply values in mmHg and bpm. The SDK does not calculate a missing mean arterial pressure or infer the device status. Use <code>effectiveDateTime</code> for the measurement time.

Pass the measurement to <code>OvokClient.saveMeasurement()</code> or, in React, the function returned by <code>useSaveMeasurement()</code>. Common request fields such as <code>patientId</code> and <code>device</code> are described in the [measurement overview](../measurements-and-health-data.md#save-measurements).

### Example

This example uses the configured <code>OvokClient</code> from the [get started guide](../getting-started.mdx). Supply values in the units listed above.

~~~ts
import { MeasurementTypeKey } from '@ovok/core';

async function saveBloodPressure() {
  return client.saveMeasurement({
    measurement: {
      measurementTypeKey: MeasurementTypeKey.bloodPressure,
      systolic: 120,
      diastolic: 80,
      meanArterialPressure: 93,
      heartRate: 68,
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
