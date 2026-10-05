---
title: "ProdCharacteristic"
slug: /fhir-elements/complex/prod-characteristic
sidebar_label: "ProdCharacteristic"
description: "Base StructureDefinition for ProdCharacteristic Type: The marketing status describes the date when a medicinal product is actually put on the market or the date as of which it is no longer available."
---

# ProdCharacteristic

Base StructureDefinition for ProdCharacteristic Type: The marketing status describes the date when a medicinal product is actually put on the market or the date as of which it is no longer available.

Complex data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | Unique id for inter-element referencing |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-modifier-extension"></span>`modifierExtension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Extensions that cannot be ignored even if unrecognized |
| <span id="element-height"></span>`height` | [Quantity](/fhir-elements/complex/quantity) | `0..1` | Where applicable, the height can be specified using a numerical value and its unit of measurement The unit of measurement shall be specified in accordance with ISO 11240 and the resulting terminology The symbol and the symbol identifier shall be used |
| <span id="element-width"></span>`width` | [Quantity](/fhir-elements/complex/quantity) | `0..1` | Where applicable, the width can be specified using a numerical value and its unit of measurement The unit of measurement shall be specified in accordance with ISO 11240 and the resulting terminology The symbol and the symbol identifier shall be used |
| <span id="element-depth"></span>`depth` | [Quantity](/fhir-elements/complex/quantity) | `0..1` | Where applicable, the depth can be specified using a numerical value and its unit of measurement The unit of measurement shall be specified in accordance with ISO 11240 and the resulting terminology The symbol and the symbol identifier shall be used |
| <span id="element-weight"></span>`weight` | [Quantity](/fhir-elements/complex/quantity) | `0..1` | Where applicable, the weight can be specified using a numerical value and its unit of measurement The unit of measurement shall be specified in accordance with ISO 11240 and the resulting terminology The symbol and the symbol identifier shall be used |
| <span id="element-nominal-volume"></span>`nominalVolume` | [Quantity](/fhir-elements/complex/quantity) | `0..1` | Where applicable, the nominal volume can be specified using a numerical value and its unit of measurement The unit of measurement shall be specified in accordance with ISO 11240 and the resulting terminology The symbol and the symbol identifier shall be used |
| <span id="element-external-diameter"></span>`externalDiameter` | [Quantity](/fhir-elements/complex/quantity) | `0..1` | Where applicable, the external diameter can be specified using a numerical value and its unit of measurement The unit of measurement shall be specified in accordance with ISO 11240 and the resulting terminology The symbol and the symbol identifier shall be used |
| <span id="element-shape"></span>`shape` | [string](/fhir-elements/primitive/string) | `0..1` | Where applicable, the shape can be specified An appropriate controlled vocabulary shall be used The term and the term identifier shall be used |
| <span id="element-color"></span>`color` | [string](/fhir-elements/primitive/string) | `0..*` | Where applicable, the color can be specified An appropriate controlled vocabulary shall be used The term and the term identifier shall be used |
| <span id="element-imprint"></span>`imprint` | [string](/fhir-elements/primitive/string) | `0..*` | Where applicable, the imprint can be specified as text |
| <span id="element-image"></span>`image` | [Attachment](/fhir-elements/complex/attachment) | `0..*` | Where applicable, the image can be provided The format of the image attachment shall be specified by regional implementations |
| <span id="element-scoring"></span>`scoring` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | Where applicable, the scoring can be specified An appropriate controlled vocabulary shall be used The term and the term identifier shall be used |

## Reference

Official FHIR R4 specification: [ProdCharacteristic](https://hl7.org/fhir/R4/datatypes.html#ProdCharacteristic).
