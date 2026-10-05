---
title: "canonical"
slug: /fhir-elements/primitive/canonical
sidebar_label: "canonical"
description: "Base StructureDefinition for canonical type: A URI that is a reference to a canonical URL on a FHIR resource"
---

# canonical

Base StructureDefinition for canonical type: A URI that is a reference to a canonical URL on a FHIR resource

Primitive data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | xml:id (or equivalent in JSON) |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-value"></span>`value` | [string](/fhir-elements/primitive/string) | `0..1` | Primitive value for canonical |

## Reference

Official FHIR R4 specification: [canonical](https://hl7.org/fhir/R4/datatypes.html#canonical).
