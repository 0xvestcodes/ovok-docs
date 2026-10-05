# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Developers and product and engineering teams at European digital-health and medtech companies building remote-monitoring medical apps. They use the documentation while evaluating and implementing OVOK.

## Product Purpose

OVOK provides a FHIR backend for medical apps, combining supported-device data with vital-sign alert decisions made by Signals. The documentation helps teams understand the platform, plan workflows, build applications, and connect healthcare systems.

## Positioning

OVOK extends a FHIR backend beyond data storage by bringing supported sensor data and Signals alert decisions into the medical-app backend.

## Operating Context

Readers are software builders who need reference material and practical guidance alongside implementation work. The documentation is published at `https://docs.ovok.com` as one Production version. The requested landing-page topics are getting started, workflow planning, building on OVOK, healthcare-ecosystem connections, and reference material.

## Capabilities and Constraints

- OVOK is a FHIR backend for medical applications with supported-device data and Signals vital-sign alert decisions.
- Supported device categories include BP monitors, sleep radars, SpO₂ monitors, urine analysers, wearables, and other supported devices. Do not name device vendors.
- The service is hosted in AWS Frankfurt and priced per monitored patient.
- Signals is MDR Class IIa. OVOK itself is not a certified product and must not be described as certified.
- The docs project uses Docusaurus and MDX. Only the Production documentation is published; install and start must not regenerate removed documentation automatically.
- Detailed technical guides and API reference content are being reorganized; do not invent endpoints, workflows, or implementation steps.

## Brand Commitments

- Use the OVOK logo mark and the same visual identity as the OVOK landing page.
- Preserve the landing-page lilac-to-purple palette (`#B2A5CD` to `#694D98`) with cool white, charcoal, and neutral supporting colors.
- Use the landing page's Geist sans and Geist Mono typefaces.

## Evidence on Hand

- The Docusaurus project contains its configuration, one Production sidebar, local search, and Copy for AI.
- The written documentation was cleaned for reorganization. Only the overview placeholder and the previously supplied landing-page outline are available as documentation content.
- No customer testimonials, case studies, customer logos, or additional certification claims were provided for the docs site.

## Product Principles

- Help developers find the next implementation step quickly.
- Explain how supported-device data and Signals fit into an OVOK-backed medical app.
- Keep navigation focused on the single Production documentation set.
- State product and regulatory facts precisely; never imply OVOK itself is certified.
