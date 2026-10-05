---
title: "ContactPoint"
slug: /fhir-elements/complex/contact-point
sidebar_label: "ContactPoint"
description: "Base StructureDefinition for ContactPoint Type: Details for all kinds of technology mediated contact points for a person or organization, including telephone, email, etc."
---

# ContactPoint

Base StructureDefinition for ContactPoint Type: Details for all kinds of technology mediated contact points for a person or organization, including telephone, email, etc.

Complex data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | Unique id for inter-element referencing |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-system"></span>`system` | [code](/fhir-elements/primitive/code) | `0..1` | phone \| fax \| email \| pager \| url \| sms \| other |
| <span id="element-value"></span>`value` | [string](/fhir-elements/primitive/string) | `0..1` | The actual contact point details |
| <span id="element-use"></span>`use` | [code](/fhir-elements/primitive/code) | `0..1` | home \| work \| temp \| old \| mobile - purpose of this contact point |
| <span id="element-rank"></span>`rank` | [positiveInt](/fhir-elements/primitive/positive-int) | `0..1` | Specify preferred order of use (1 = highest) |
| <span id="element-period"></span>`period` | [Period](/fhir-elements/complex/period) | `0..1` | Time period when the contact point was/is in use |

## Reference

Official FHIR R4 specification: [ContactPoint](https://hl7.org/fhir/R4/datatypes.html#ContactPoint).
