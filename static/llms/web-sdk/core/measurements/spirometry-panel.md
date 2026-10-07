# Spirometry panel

The SDK exports a spirometry-shaped interface, but the category key is not connected to measurement reads or saves.

## Support in @ovok/core

- **Category key:** <code>spirometryPanel</code> (<code>spirometry-panel</code>)
- **Read:** Not supported by the typed observation mapper.
- **Save:** Not supported by the typed measurement save workflow.

The enum entry is a declared category key, not evidence of a complete measurement API. The current React measurement hook cannot return a typed value for this category, and the save service registry has no service for it.

## Declared shape

The exported <code>SpirometryMeasurement</code> shape contains optional string fields <code>fvc</code>, <code>fev1</code>, <code>fev0.5</code>, <code>fev1/fvc</code>, <code>pef</code>, <code>fef25</code>, <code>fef50</code>, <code>fef75</code>, and <code>fef2575</code>, plus a required <code>spirometryValues</code> array of coded values. The type does not define units for the strings, and the shape does not bind itself to <code>MeasurementTypeKey.spirometryPanel</code>.

## Current behavior

There is no spirometry save service or read-code mapping. The declared spirometry Observation code and the exported shape do not provide serialization behavior. Do not use this type with <code>saveMeasurement()</code> until a typed workflow is implemented.

Do not pass this key to <code>useObservations()</code> or <code>saveMeasurement()</code> and expect a measurement workflow. The documented supported categories are listed in the [measurement support matrix](../measurements-and-health-data.md#measurement-support).

## Related pages

- [Measurements and health data](../measurements-and-health-data.md)

- [FHIR Observation resource](https://docs.ovok.com/api/fhir/r4/observation)
