---
title: "Range"
slug: /fhir-elements/complex/range
sidebar_label: "Range"
description: "Base StructureDefinition for Range Type: A set of ordered Quantities defined by a low and high limit."
---

# Range

Base StructureDefinition for Range Type: A set of ordered Quantities defined by a low and high limit.

Complex data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | Unique id for inter-element referencing |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-low"></span>`low` | [Quantity](/fhir-elements/complex/quantity) | `0..1` | Low limit |
| <span id="element-high"></span>`high` | [Quantity](/fhir-elements/complex/quantity) | `0..1` | High limit |

## Reference

Official FHIR R4 specification: [Range](https://hl7.org/fhir/R4/datatypes.html#Range).
