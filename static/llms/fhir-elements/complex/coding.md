---
title: "Coding"
slug: /fhir-elements/complex/coding
sidebar_label: "Coding"
description: "Base StructureDefinition for Coding Type: A reference to a code defined by a terminology system."
---

# Coding

Base StructureDefinition for Coding Type: A reference to a code defined by a terminology system.

Complex data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | Unique id for inter-element referencing |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-system"></span>`system` | [uri](/fhir-elements/primitive/uri) | `0..1` | Identity of the terminology system |
| <span id="element-version"></span>`version` | [string](/fhir-elements/primitive/string) | `0..1` | Version of the system - if relevant |
| <span id="element-code"></span>`code` | [code](/fhir-elements/primitive/code) | `0..1` | Symbol in syntax defined by the system |
| <span id="element-display"></span>`display` | [string](/fhir-elements/primitive/string) | `0..1` | Representation defined by the system |
| <span id="element-user-selected"></span>`userSelected` | [boolean](/fhir-elements/primitive/boolean) | `0..1` | If this coding was chosen directly by the user |

## Reference

Official FHIR R4 specification: [Coding](https://hl7.org/fhir/R4/datatypes.html#Coding).
