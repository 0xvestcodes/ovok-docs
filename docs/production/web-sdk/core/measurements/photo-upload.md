# Photo upload

This key is declared for a photo-related category, but it is not wired to a measurement save or read workflow.

## Support in @ovok/core

- **Category key:** <code>photoUpload</code> (<code>photo-upload</code>)
- **Read:** Not supported by the typed observation mapper.
- **Save:** Not supported by the typed measurement save workflow.

The enum entry is a declared category key, not evidence of a complete measurement API. The current React measurement hook cannot return a typed value for this category, and the save service registry has no service for it.

## Declared shape

No category-specific measurement interface or image payload field is exported for this key.

## Current behavior

The key has no registered save service and no observation-code mapping. It cannot be used with the typed measurement save and read APIs, and the measurement shape does not carry an image or binary payload.

Do not pass this key to <code>useObservations()</code> or <code>saveMeasurement()</code> and expect a measurement workflow. The documented supported categories are listed in the [measurement support matrix](../measurements-and-health-data.md#measurement-support).

## Related pages

- [Measurements and health data](../measurements-and-health-data.md)
