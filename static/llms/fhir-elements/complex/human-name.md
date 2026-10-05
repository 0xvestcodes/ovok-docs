---
title: "HumanName"
slug: /fhir-elements/complex/human-name
sidebar_label: "HumanName"
description: "Base StructureDefinition for HumanName Type: A human's name with the ability to identify parts and usage."
---

# HumanName

Base StructureDefinition for HumanName Type: A human's name with the ability to identify parts and usage.

Complex data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | Unique id for inter-element referencing |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-use"></span>`use` | [code](/fhir-elements/primitive/code) | `0..1` | usual \| official \| temp \| nickname \| anonymous \| old \| maiden |
| <span id="element-text"></span>`text` | [string](/fhir-elements/primitive/string) | `0..1` | Text representation of the full name |
| <span id="element-family"></span>`family` | [string](/fhir-elements/primitive/string) | `0..1` | Family name (often called 'Surname') |
| <span id="element-given"></span>`given` | [string](/fhir-elements/primitive/string) | `0..*` | Given names (not always 'first'). Includes middle names |
| <span id="element-prefix"></span>`prefix` | [string](/fhir-elements/primitive/string) | `0..*` | Parts that come before the name |
| <span id="element-suffix"></span>`suffix` | [string](/fhir-elements/primitive/string) | `0..*` | Parts that come after the name |
| <span id="element-period"></span>`period` | [Period](/fhir-elements/complex/period) | `0..1` | Time period when name was/is in use |

## Reference

Official FHIR R4 specification: [HumanName](https://hl7.org/fhir/R4/datatypes.html#HumanName).
