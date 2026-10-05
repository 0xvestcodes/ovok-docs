---
title: "Attachment"
slug: /fhir-elements/complex/attachment
sidebar_label: "Attachment"
description: "Base StructureDefinition for Attachment Type: For referring to data content defined in other formats."
---

# Attachment

Base StructureDefinition for Attachment Type: For referring to data content defined in other formats.

Complex data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | Unique id for inter-element referencing |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-content-type"></span>`contentType` | [code](/fhir-elements/primitive/code) | `0..1` | Mime type of the content, with charset etc. |
| <span id="element-language"></span>`language` | [code](/fhir-elements/primitive/code) | `0..1` | Human language of the content (BCP-47) |
| <span id="element-data"></span>`data` | [base64Binary](/fhir-elements/primitive/base64-binary) | `0..1` | Data inline, base64ed |
| <span id="element-url"></span>`url` | [url](/fhir-elements/primitive/url) | `0..1` | Uri where the data can be found |
| <span id="element-size"></span>`size` | [unsignedInt](/fhir-elements/primitive/unsigned-int) | `0..1` | Number of bytes of content (if url provided) |
| <span id="element-hash"></span>`hash` | [base64Binary](/fhir-elements/primitive/base64-binary) | `0..1` | Hash of the data (sha-1, base64ed) |
| <span id="element-title"></span>`title` | [string](/fhir-elements/primitive/string) | `0..1` | Label to display in place of the data |
| <span id="element-creation"></span>`creation` | [dateTime](/fhir-elements/primitive/date-time) | `0..1` | Date attachment was first created |

## Reference

Official FHIR R4 specification: [Attachment](https://hl7.org/fhir/R4/datatypes.html#Attachment).
