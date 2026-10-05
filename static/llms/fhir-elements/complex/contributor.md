---
title: "Contributor"
slug: /fhir-elements/complex/contributor
sidebar_label: "Contributor"
description: "Base StructureDefinition for Contributor Type: A contributor to the content of a knowledge asset, including authors, editors, reviewers, and endorsers."
---

# Contributor

Base StructureDefinition for Contributor Type: A contributor to the content of a knowledge asset, including authors, editors, reviewers, and endorsers.

Complex data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | Unique id for inter-element referencing |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-type"></span>`type` | [code](/fhir-elements/primitive/code) | `1..1` | author \| editor \| reviewer \| endorser |
| <span id="element-name"></span>`name` | [string](/fhir-elements/primitive/string) | `1..1` | Who contributed the content |
| <span id="element-contact"></span>`contact` | [ContactDetail](/fhir-elements/complex/contact-detail) | `0..*` | Contact details of the contributor |

## Reference

Official FHIR R4 specification: [Contributor](https://hl7.org/fhir/R4/datatypes.html#Contributor).
