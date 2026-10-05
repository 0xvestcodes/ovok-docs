---
title: "Ratio"
slug: /fhir-elements/complex/ratio
sidebar_label: "Ratio"
description: "Base StructureDefinition for Ratio Type: A relationship of two Quantity values - expressed as a numerator and a denominator."
---

# Ratio

Base StructureDefinition for Ratio Type: A relationship of two Quantity values - expressed as a numerator and a denominator.

Complex data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | Unique id for inter-element referencing |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-numerator"></span>`numerator` | [Quantity](/fhir-elements/complex/quantity) | `0..1` | Numerator value |
| <span id="element-denominator"></span>`denominator` | [Quantity](/fhir-elements/complex/quantity) | `0..1` | Denominator value |

## Reference

Official FHIR R4 specification: [Ratio](https://hl7.org/fhir/R4/datatypes.html#Ratio).
