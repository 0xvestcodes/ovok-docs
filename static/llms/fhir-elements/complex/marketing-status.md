---
title: "MarketingStatus"
slug: /fhir-elements/complex/marketing-status
sidebar_label: "MarketingStatus"
description: "Base StructureDefinition for MarketingStatus Type: The marketing status describes the date when a medicinal product is actually put on the market or the date as of which it is no longer available."
---

# MarketingStatus

Base StructureDefinition for MarketingStatus Type: The marketing status describes the date when a medicinal product is actually put on the market or the date as of which it is no longer available.

Complex data type in FHIR R4. Maturity: Not stated.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
| <span id="element-id"></span>`id` | [string](/fhir-elements/primitive/string) | `0..1` | Unique id for inter-element referencing |
| <span id="element-extension"></span>`extension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Additional content defined by implementations |
| <span id="element-modifier-extension"></span>`modifierExtension` | [Extension](/fhir-elements/complex/extension) | `0..*` | Extensions that cannot be ignored even if unrecognized |
| <span id="element-country"></span>`country` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `1..1` | The country in which the marketing authorisation has been granted shall be specified It should be specified using the ISO 3166 ‑ 1 alpha-2 code elements |
| <span id="element-jurisdiction"></span>`jurisdiction` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `0..1` | Where a Medicines Regulatory Agency has granted a marketing authorisation for which specific provisions within a jurisdiction apply, the jurisdiction can be specified using an appropriate controlled terminology The controlled term and the controlled term identifier shall be specified |
| <span id="element-status"></span>`status` | [CodeableConcept](/fhir-elements/complex/codeable-concept) | `1..1` | This attribute provides information on the status of the marketing of the medicinal product See ISO/TS 20443 for more information and examples |
| <span id="element-date-range"></span>`dateRange` | [Period](/fhir-elements/complex/period) | `1..1` | The date when the Medicinal Product is placed on the market by the Marketing Authorisation Holder (or where applicable, the manufacturer/distributor) in a country and/or jurisdiction shall be provided A complete date consisting of day, month and year shall be specified using the ISO 8601 date format NOTE “Placed on the market” refers to the release of the Medicinal Product into the distribution chain |
| <span id="element-restore-date"></span>`restoreDate` | [dateTime](/fhir-elements/primitive/date-time) | `0..1` | The date when the Medicinal Product is placed on the market by the Marketing Authorisation Holder (or where applicable, the manufacturer/distributor) in a country and/or jurisdiction shall be provided A complete date consisting of day, month and year shall be specified using the ISO 8601 date format NOTE “Placed on the market” refers to the release of the Medicinal Product into the distribution chain |

## Reference

Official FHIR R4 specification: [MarketingStatus](https://hl7.org/fhir/R4/datatypes.html#MarketingStatus).
