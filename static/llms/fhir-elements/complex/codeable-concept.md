---
title: "CodeableConcept"
slug: /fhir-elements/complex/codeable-concept
sidebar_label: "CodeableConcept"
description: "Base StructureDefinition for CodeableConcept Type: A concept that may be defined by a formal reference to a terminology or ontology or may be provided by text."
---

# CodeableConcept

Base StructureDefinition for CodeableConcept Type: A concept that may be defined by a formal reference to a terminology or ontology or may be provided by text.

Complex data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | Unique id for inter-element referencing |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-coding"></span>`coding` | [Coding](/fhir-elements/complex/coding) | `0..*` | Code defined by a terminology system |
| <span id="element-text"></span>`text` | [string](/fhir-elements/primitive/string) | `0..1` | Plain text representation of the concept |

## Reference

Official FHIR R4 specification: [CodeableConcept](https://hl7.org/fhir/R4/datatypes.html#CodeableConcept).
