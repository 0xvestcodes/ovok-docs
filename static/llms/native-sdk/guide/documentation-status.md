---
title: Documentation coverage
description: Public SDK documentation inventory and maintenance checks
sidebar_position: 30
---

# Documentation coverage

This page maps the public `@ovok/native` surface to its task guides and component
references. It reflects package version **1.10.4** and the module entry points
exported by `src/index.tsx` and `package.json`.

## Coverage map

| SDK area | Guide | Component and API references |
| --- | --- | --- |
| Install, compatibility, and runtime setup | [Installation](/native-sdk/guide/installation) · [App shell](/native-sdk/guide/app-shell) | [Polyfills](/native-sdk/components/polyfills) · [Theme](/native-sdk/components/theme) |
| Authentication and session UI | [Authentication](/native-sdk/guide/authentication) | [Auth components](/native-sdk/components/auth) |
| Bluetooth connection and measurement | [Bluetooth](/native-sdk/guide/bluetooth) | [Bluetooth management](/native-sdk/components/bt-management) · [Device UI](/native-sdk/components/bt-device) · [Device manuals](/native-sdk/components/bt-device-instructions) |
| Device catalog and supported hardware | [Device catalog](/native-sdk/guide/device-catalog) · [All supported devices](/native-sdk/guide/supported-devices) | [Catalog and device references](/native-sdk/components/bt-device) |
| Bluetooth and Android background delivery | [Background sync](/native-sdk/guide/background-sync) | [Background sync APIs](/native-sdk/components/background-sync) |
| HealthKit and Health Connect | [Health data](/native-sdk/guide/health-data) | [Health sync components](/native-sdk/components/data-sync) |
| Measurement field semantics | [Measurement field catalog](/native-sdk/guide/measurement-field-catalog) | [Measurement components](/native-sdk/components/measurement) |
| App UI and reusable task flows | [App UI](/native-sdk/guide/ui-modules) · [Reusable flows](/native-sdk/guide/reusable-flows) | [UI components](/native-sdk/components/ui) |
| Guided breathing | [Breathing exercises](/native-sdk/guide/breathing-exercises) | [Breathing exercise components](/native-sdk/components/breathing-exercise) |
| Content cards, lists, and Composition details | [Content](/native-sdk/guide/content) | [Content components and context](/native-sdk/components/content) |
| CMS content and translations | [CMS](/native-sdk/guide/cms) | [CMS hooks](/native-sdk/components/cms) |
| Diary cards | [Diary](/native-sdk/guide/diary) | [Diary components](/native-sdk/components/diary) |
| Journal prompts and entries | [Journal](/native-sdk/guide/journal) | [Journal components](/native-sdk/components/journal) |
| Language selection | [Language switcher](/native-sdk/guide/language-switcher) | [Language switcher components](/native-sdk/components/language-switcher) |
| Measurement lists and ranges | [Measurements](/native-sdk/guide/measurements) | [Measurement components](/native-sdk/components/measurement) |
| Observation detail presentation | [Observation details](/native-sdk/guide/observation-details) | [Observation detail components](/native-sdk/components/observation-detail) |
| Patient cards and lists | [Patient UI](/native-sdk/guide/patient-ui) | [Patient components](/native-sdk/components/patient) |
| PDF documents | [PDF viewer](/native-sdk/guide/pdf-viewer) | [PDFViewer](/native-sdk/components/pdf) |
| Selection sheets | [Picker sheets](/native-sdk/guide/picker-sheet) | [PickerSheet and WheelPicker](/native-sdk/components/picker-sheet) |
| Linear and circular progress indicators | [Progress bars](/native-sdk/guide/progress-bar) · [Progress ring](/native-sdk/guide/progress-ring) | [ProgressBar](/native-sdk/components/progress-bar) · [ProgressRing](/native-sdk/components/progress-ring) |
| FHIR Questionnaire rendering and submission | [Questionnaire forms](/native-sdk/guide/questionnaire-forms) | [Questionnaire components and advanced API](/native-sdk/components/questionnaire-response-form) |
| Settings lists | [Settings](/native-sdk/guide/settings) | [Setting components](/native-sdk/components/setting) |
| Real-time socket events | [Real-time sockets](/native-sdk/guide/realtime-sockets) | [Socket provider, hooks, and types](/native-sdk/components/socket) |
| In-screen tabs | [Tabs](/native-sdk/guide/tabs) | [Tab components and provider](/native-sdk/components/tab) |
| Measurement task tiles | [Tiles](/native-sdk/guide/tiles) | [Tile components](/native-sdk/components/tile) |
| Ovok-hosted images | [Images](/native-sdk/guide/images) | [OptimizedImage](/native-sdk/components/optimized-image) |
| Form, conditional, animation, and telemetry helpers | [SDK helpers](/native-sdk/guide/helpers) · [Observability](/native-sdk/guide/observability) | [Helpers](/native-sdk/components/helpers) |
| Root exports and subpath imports | [Public API map](/native-sdk/guide/public-api) | Generated from package exports and source barrels |
| Local development, release, and docs sync | [Development and release](/native-sdk/guide/release-and-development) | Repository scripts and CI workflows |
| Platform limits and issue diagnosis | [Troubleshooting](/native-sdk/guide/troubleshooting) | Feature-specific references linked above |

## Keeping coverage current

When a public module, export, prop, native permission, or peer dependency changes:

1. Update the task guide for the affected workflow and the matching component
   reference.
2. Run `yarn docs:generate` to refresh the public API map and LLM reference files.
3. Run `yarn doc build` to validate Docusaurus pages, sidebar entries, and internal
   links.
4. Sync the `doc/docs/` tree into `Actimi/ovok-docs` using the repository's
   `scripts/sync-docs-to-ovok-docs.mjs` workflow.

The docs workflow targets the `dev` branch of `Actimi/ovok-docs`. The SDK repository
remains the source of truth for these pages.

## License source

The repository's root `LICENSE` file is the license source. `package.json` points to
that file with `SEE LICENSE IN LICENSE`; this documentation does not make a separate
licensing claim.
