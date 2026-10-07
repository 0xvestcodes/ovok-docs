# Measurements and health data

Use this guide to choose a measurement category, understand its data shape, and read or save values through <code>@ovok/core</code>. Each declared category has a separate page with field details and an app-level example.

The SDK maps supported measurements to FHIR Observation resources. A category key selects the measurement shape; it does not by itself guarantee that the SDK can read or save that category.

## Measurement support

The SDK declares 22 measurement category keys. Eighteen currently have a typed observation read mapping and save service. Four are declared keys without a working measurement workflow.

| Category | Key | Read | Save |
| --- | --- | --- | --- |
| [Blood glucose](measurements/blood-glucose.md) | <code>bloodGlucose</code> | Yes | Yes |
| [Blood pressure](measurements/blood-pressure.md) | <code>bloodPressure</code> | Yes | Yes |
| [ECG](measurements/ecg.md) | <code>ecg</code> | Yes | Yes |
| [Blood oxygen and pulse rate](measurements/blood-oxygen-pulse-rate.md) | <code>bloodOxygenPulseRate</code> | Yes | Yes |
| [Body weight](measurements/body-weight.md) | <code>bodyWeight</code> | Yes | Yes |
| [Body temperature](measurements/body-temperature.md) | <code>temperature</code> | Yes | Yes |
| [Urine analysis](measurements/urine-analysis.md) | <code>urineAnalysis</code> | Yes | Yes |
| [Uric acid legacy key](measurements/uric-acid.md) | <code>uricAcid</code> | Yes, deprecated alias | Yes, deprecated alias |
| [Heart rate](measurements/heart-rate.md) | <code>heartRate</code> | Yes | Yes |
| [Heart-rate variability](measurements/heart-rate-variability.md) | <code>heartRateVariability</code> | Yes | Yes |
| [Respiratory rate](measurements/respiratory-rate.md) | <code>respiratoryRate</code> | Yes | Yes |
| [VO₂ max](measurements/vo2-max.md) | <code>vo2Max</code> | Yes | Yes |
| [Step count](measurements/step-count.md) | <code>stepCount</code> | Yes | Yes |
| [Resting heart rate](measurements/resting-heart-rate.md) | <code>restingHeartRate</code> | Yes | Yes |
| [Walking heart-rate average](measurements/walking-heart-rate-average.md) | <code>walkingHeartRateAverage</code> | Yes | Yes |
| [Symptom questionnaire](measurements/symptom-questionnaire.md) | <code>symptomQuestionnaire</code> | No | No |
| [COSINUSS multiparameter](measurements/cosinuss-multi-param.md) | <code>cosinussMultiParam</code> | No | No |
| [Photo upload](measurements/photo-upload.md) | <code>photoUpload</code> | No | No |
| [Spirometry panel](measurements/spirometry-panel.md) | <code>spirometryPanel</code> | No | No |
| [Lipid panel](measurements/lipid-panel.md) | <code>lipidPanel</code> | Yes | Yes |
| [Respiratory therapy](measurements/respiratory-therapy.md) | <code>respiratoryTherapy</code> | Yes | Yes |
| [Baby sleep](measurements/baby-sleep.md) | <code>babySleep</code> | Yes | Yes |

The four unsupported keys are present in the enum only, except that spirometry also has a data shape declaration. None has a complete typed observation read and save workflow. Do not pass them to the measurement hooks or save method and expect the SDK to handle them.

## Measurement types

Each linked page documents the category key, public fields, units, read mapping, save behavior, limitations, and an example:

- [Blood glucose](measurements/blood-glucose.md)
- [Blood pressure](measurements/blood-pressure.md)
- [ECG](measurements/ecg.md)
- [Blood oxygen and pulse rate](measurements/blood-oxygen-pulse-rate.md)
- [Body weight](measurements/body-weight.md)
- [Body temperature](measurements/body-temperature.md)
- [COSINUSS multiparameter](measurements/cosinuss-multi-param.md)
- [Urine analysis](measurements/urine-analysis.md)
- [Uric acid legacy key](measurements/uric-acid.md)
- [Heart rate](measurements/heart-rate.md)
- [Heart-rate variability](measurements/heart-rate-variability.md)
- [Respiratory rate](measurements/respiratory-rate.md)
- [VO₂ max](measurements/vo2-max.md)
- [Photo upload](measurements/photo-upload.md)
- [Spirometry panel](measurements/spirometry-panel.md)
- [Step count](measurements/step-count.md)
- [Resting heart rate](measurements/resting-heart-rate.md)
- [Walking heart-rate average](measurements/walking-heart-rate-average.md)
- [Symptom questionnaire](measurements/symptom-questionnaire.md)
- [Lipid panel](measurements/lipid-panel.md)
- [Respiratory therapy](measurements/respiratory-therapy.md)
- [Baby sleep](measurements/baby-sleep.md)

## Read measurements in React

Render the component below <code>OvokProvider</code> and call <code>useObservations()</code> from a client-side component. Pass one or more supported category keys. Use <code>patientId</code> and <code>period</code> to scope the search.

~~~tsx
import { MeasurementTypeKey, useObservations } from '@ovok/core';

const types = [
  MeasurementTypeKey.bloodGlucose,
  MeasurementTypeKey.heartRate,
] as const;

export function HealthReadings({ patientId }: { patientId?: string }) {
  const { measurements, observations, loading, error } = useObservations({
    types,
    patientId,
    period: { start: new Date('2026-10-01T00:00:00Z') },
  });

  if (loading) return <p>Loading readings…</p>;
  if (error) return <p role="alert">{error.message}</p>;

  return (
    <section>
      <p>{measurements.length} mapped measurement groups</p>
      <p>{observations.length} matching Observation resources</p>
    </section>
  );
}
~~~

The hook returns mapped <code>measurements</code>, the original read-only <code>observations</code>, a <code>loading</code> flag, and an optional <code>error</code>. A single measurement can map to multiple Observations, and one ECG recording or urine strip can contain multiple related resources. Keep the original resources when the interface needs source metadata or effective times not represented in the typed measurement.

If <code>patientId</code> is omitted, the hook does not add a patient filter. Use an explicit patient ID when the screen must be scoped to one patient. See the [useObservations reference](hooks/use-observations.md) for the full query options and state behavior.

## Save measurements

Use <code>useSaveMeasurement()</code> in React, or call <code>saveMeasurement()</code> on a configured <code>OvokClient</code> from non-component code. Every request needs a typed measurement.

| Request field | Required | Purpose |
| --- | --- | --- |
| <code>measurement</code> | Yes | Category key and category-specific values. |
| <code>patientId</code> | No | When supplied, targets <code>Patient/{id}</code>. When omitted, the SDK uses the signed-in profile reference, which can be a Patient or Practitioner. |
| <code>effectiveDateTime</code> | No | Effective time for categories that use a single observation time. Some categories, such as step count, use measurement-specific interval fields. |
| <code>device</code> | No | Device details associated with the observations. |

The shared device shape accepts <code>name</code>, <code>localName</code>, <code>manufacturerData</code>, <code>manufacturerName</code>, <code>model</code>, <code>sn</code>, <code>id</code>, and optional <code>batteryPercentage</code> from 0 to 100.

~~~ts
import { MeasurementTypeKey, OvokClient } from '@ovok/core';

const client = new OvokClient({
  baseUrl: 'https://api.sandbox.ovok.com',
  fhirUrlPath: '/fhir/R4/',
});

async function saveReading() {
  return client.saveMeasurement({
    measurement: {
      measurementTypeKey: MeasurementTypeKey.heartRate,
      heartRate: 72,
    },
    effectiveDateTime: new Date(),
  });
}
~~~

Without offline queueing, a completed request returns a saved result or rejects with an error. When the opt-in offline queue is enabled, the result can instead have <code>status: 'queued'</code> and a queue ID. Treat that result as pending until a later queue flush confirms the save. See [useSaveMeasurement](hooks/use-save-measurement.md) and [offline measurement saves](offline-measurement-saves.md).

## Units, precision, and dates

Use the units stated on each category page. Direct SDK saves do not generally convert user-entered units. Some services round values to a documented precision before saving; the page for each category lists that behavior.

Use JavaScript <code>Date</code> values for date fields. The request-level <code>effectiveDateTime</code> applies to categories that store a single effective time. Step counts can specify a start and end interval, ECG uses its <code>recordedAt</code> field for recording time, and urine analysis uses <code>recordedAt</code> for the strip time. See the individual type page for category-specific timing behavior.

## Data sources and interpretation

The SDK maps and transports values. It does not establish which devices or platform integrations produce data for a project, interpret a measurement clinically, or diagnose a condition. Data availability depends on the app’s permissions, device source, and project configuration. Check the [data ingestion guide](https://docs.ovok.com/data-ingestion) for platform-side ingestion behavior.

For the resource format and coded observation representation, see the [FHIR Observation reference](https://docs.ovok.com/api/fhir/r4/observation). Questionnaire answers use a separate QuestionnaireResponse workflow; see the [QuestionnaireResponse reference](https://docs.ovok.com/api/fhir/r4/questionnaire-response) and the [symptom questionnaire category page](measurements/symptom-questionnaire.md).
