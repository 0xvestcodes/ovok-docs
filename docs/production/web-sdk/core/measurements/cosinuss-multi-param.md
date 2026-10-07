# COSINUSS multiparameter

This key is declared for a multiparameter category, but the SDK does not currently provide a typed measurement workflow for it.

## Support in @ovok/core

- **Category key:** <code>cosinussMultiParam</code> (<code>cosinuss-multi-param</code>)
- **Read:** Not supported by the typed observation mapper.
- **Save:** Not supported by the typed measurement save workflow.

The enum entry is a declared category key, not evidence of a complete measurement API. The current React measurement hook cannot return a typed value for this category, and the save service registry has no service for it.

## Declared shape

No category-specific measurement interface or documented field set is exported for this key.

## Current behavior

The key has no registered save service and no observation-code mapping. The current measurement hooks cannot read or save it as a typed measurement. Device connectivity or incoming platform data does not change this SDK support status.

Do not pass this key to <code>useObservations()</code> or <code>saveMeasurement()</code> and expect a measurement workflow. The documented supported categories are listed in the [measurement support matrix](../measurements-and-health-data.md#measurement-support).

## Related pages

- [Measurements and health data](../measurements-and-health-data.md)
