---
title: "ContactDetail"
slug: /fhir-elements/complex/contact-detail
sidebar_label: "ContactDetail"
description: "Base StructureDefinition for ContactDetail Type: Specifies contact information for a person or organization."
---

# ContactDetail

Base StructureDefinition for ContactDetail Type: Specifies contact information for a person or organization.

Complex data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | Unique id for inter-element referencing |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-name"></span>`name` | [string](/fhir-elements/primitive/string) | `0..1` | Name of an individual to contact |
| <span id="element-telecom"></span>`telecom` | [ContactPoint](/fhir-elements/complex/contact-point) | `0..*` | Contact details for individual or organization |

## Reference

Official FHIR R4 specification: [ContactDetail](https://hl7.org/fhir/R4/datatypes.html#ContactDetail).
