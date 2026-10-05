---
title: "date"
slug: /fhir-elements/primitive/date
sidebar_label: "date"
description: "Base StructureDefinition for date Type: A date or partial date (e.g. just year or year + month). There is no time zone. The format is a union of the schema types gYear, gYearMonth and date. Dates SHALL be valid dates."
---

# date

Base StructureDefinition for date Type: A date or partial date (e.g. just year or year + month). There is no time zone. The format is a union of the schema types gYear, gYearMonth and date. Dates SHALL be valid dates.

Primitive data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | xml:id (or equivalent in JSON) |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-value"></span>`value` | http://hl7.org/fhirpath/System.Date | `0..1` | Primitive value for date |

## Reference

Official FHIR R4 specification: [date](https://hl7.org/fhir/R4/datatypes.html#date).
