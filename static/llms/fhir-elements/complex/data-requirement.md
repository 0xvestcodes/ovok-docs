---
title: "DataRequirement"
slug: /fhir-elements/complex/data-requirement
sidebar_label: "DataRequirement"
description: "Base StructureDefinition for DataRequirement Type: Describes a required data item for evaluation in terms of the type of data, and optional code or date-based filters of the data."
---

# DataRequirement

Base StructureDefinition for DataRequirement Type: Describes a required data item for evaluation in terms of the type of data, and optional code or date-based filters of the data.

Complex data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | Unique id for inter-element referencing |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-type"></span>`type` | [code](/fhir-elements/primitive/code) | `1..1` | The type of the required data |
| <span id="element-profile"></span>`profile` | [canonical](/fhir-elements/primitive/canonical) | `0..*` | The profile of the required data |
| <span id="element-subject-x"></span>`subject[x]` | [CodeableConcept](/fhir-elements/complex/codeable-concept), [Reference](/fhir-elements/complex/reference) | `0..1` | E.g. Patient, Practitioner, RelatedPerson, Organization, Location, Device |
| <span id="element-must-support"></span>`mustSupport` | [string](/fhir-elements/primitive/string) | `0..*` | Indicates specific structure elements that are referenced by the knowledge module |
| <span id="element-code-filter"></span>`codeFilter` | [Element](/fhir-elements/complex/element) | `0..*` | What codes are expected |
| <span id="element-date-filter"></span>`dateFilter` | [Element](/fhir-elements/complex/element) | `0..*` | What dates/date ranges are expected |
| <span id="element-limit"></span>`limit` | [positiveInt](/fhir-elements/primitive/positive-int) | `0..1` | Number of results |
| <span id="element-sort"></span>`sort` | [Element](/fhir-elements/complex/element) | `0..*` | Order of the results |

## Reference

Official FHIR R4 specification: [DataRequirement](https://hl7.org/fhir/R4/datatypes.html#DataRequirement).
