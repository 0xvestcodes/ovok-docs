---
title: "SampledData"
slug: /fhir-elements/complex/sampled-data
sidebar_label: "SampledData"
description: "Base StructureDefinition for SampledData Type: A series of measurements taken by a device, with upper and lower limits. There may be more than one dimension in the data."
---

# SampledData

Base StructureDefinition for SampledData Type: A series of measurements taken by a device, with upper and lower limits. There may be more than one dimension in the data.

Complex data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | Unique id for inter-element referencing |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-origin"></span>`origin` | [Quantity](/fhir-elements/complex/quantity) | `1..1` | Zero value and units |
| <span id="element-period"></span>`period` | [decimal](/fhir-elements/primitive/decimal) | `1..1` | Number of milliseconds between samples |
| <span id="element-factor"></span>`factor` | [decimal](/fhir-elements/primitive/decimal) | `0..1` | Multiply data by this before adding to origin |
| <span id="element-lower-limit"></span>`lowerLimit` | [decimal](/fhir-elements/primitive/decimal) | `0..1` | Lower limit of detection |
| <span id="element-upper-limit"></span>`upperLimit` | [decimal](/fhir-elements/primitive/decimal) | `0..1` | Upper limit of detection |
| <span id="element-dimensions"></span>`dimensions` | [positiveInt](/fhir-elements/primitive/positive-int) | `1..1` | Number of sample points at each time point |
| <span id="element-data"></span>`data` | [string](/fhir-elements/primitive/string) | `0..1` | Decimal values with spaces, or "E" \| "U" \| "L" |

## Reference

Official FHIR R4 specification: [SampledData](https://hl7.org/fhir/R4/datatypes.html#SampledData).
