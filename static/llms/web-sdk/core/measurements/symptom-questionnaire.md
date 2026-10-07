# Symptom questionnaire

This key names a questionnaire-related category, but it is not a measurement type supported by the SDK's observation hooks.

## Support in @ovok/core

- **Category key:** <code>symptomQuestionnaire</code> (<code>symptom-questionnaire</code>)
- **Read:** Not supported by the typed observation mapper.
- **Save:** Not supported by the typed measurement save workflow.

The enum entry is a declared category key, not evidence of a complete measurement API. The current React measurement hook cannot return a typed value for this category, and the save service registry has no service for it.

## Declared shape

No category-specific measurement interface is exported for this key. The generic base measurement only supplies the discriminator and does not define questionnaire answers.

## Current behavior

<code>useObservations()</code> explicitly excludes this key. The measurement save registry also has no service for it. Questionnaire answers use QuestionnaireResponse resources and the separate questionnaire-response client methods; they do not use this measurement key.

Do not pass this key to <code>useObservations()</code> or <code>saveMeasurement()</code> and expect a measurement workflow. The documented supported categories are listed in the [measurement support matrix](../measurements-and-health-data.md#measurement-support).

## Related pages

- [Measurements and health data](../measurements-and-health-data.md)

- [QuestionnaireResponse resource](https://docs.ovok.com/api/fhir/r4/questionnaire-response)
- [Populate a questionnaire](https://docs.ovok.com/primitives/populate-questionnaire)
