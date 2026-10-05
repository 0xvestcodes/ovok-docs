---
title: "uuid"
slug: /fhir-elements/primitive/uuid
sidebar_label: "uuid"
description: "Base StructureDefinition for uuid type: A UUID, represented as a URI"
---

# uuid

Base StructureDefinition for uuid type: A UUID, represented as a URI

Primitive data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | xml:id (or equivalent in JSON) |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-value"></span>`value` | [string](/fhir-elements/primitive/string) | `0..1` | Primitive value for uuid |

## Reference

Official FHIR R4 specification: [uuid](https://hl7.org/fhir/R4/datatypes.html#uuid).
