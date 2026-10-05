#!/usr/bin/env node

/**
 * Sync the official FHIR R4 core package and generate resource and data type pages.
 *
 * The package archive is committed so the exact definitions used to build the
 * docs are reviewable and available to local builds. Run with --cached to
 * regenerate pages from that archive without fetching it again.
 */

import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(scriptDir, '..');
const schemasDir = join(repoRoot, 'schemas', 'fhir-r4');
const archivePath = join(schemasDir, 'hl7.fhir.r4.core.tgz');
const r4DocsDir = join(repoRoot, 'docs', 'production', 'api', 'fhir', 'r4');
const resourcesDir = join(r4DocsDir, 'resources');
const elementsDir = join(repoRoot, 'docs', 'production', 'fhir-elements');
const elementGroups = ['primitive', 'complex', 'foundation'];
const packageUrl = 'https://hl7.org/fhir/R4/hl7.fhir.r4.core.tgz';
const cachedOnly = process.argv.includes('--cached');

function writeIfChanged(path, contents) {
  if (existsSync(path) && readFileSync(path, 'utf8') === contents) return false;
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, contents);
  return true;
}

function safeSlug(value) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();
}

function cell(value) {
  return String(value ?? '—')
    .replace(/[\r\n]+/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/\*\s+/g, '; ')
    .replace(/:\s*;\s*/g, ': ')
    .replace(/\|/g, '\\|')
    .replace(/\{/g, '&#123;')
    .replace(/\}/g, '&#125;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

function fmmValue(structure) {
  const extension = structure.extension?.find(
    (item) => item.url === 'http://hl7.org/fhir/StructureDefinition/structuredefinition-fmm',
  );
  const value = extension?.valueInteger ?? extension?.valueString;
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return value ? String(value) : 'Not stated';
  if (numeric >= 6) return `Normative (FMM ${numeric})`;
  if (numeric === 0) return 'Draft (FMM 0)';
  return `Trial Use ${numeric} (FMM ${numeric})`;
}

function typeLink(typeName, typeLinks) {
  const target = typeLinks.get(typeName);
  return target ? `[${cell(typeName)}](${target})` : cell(typeName);
}

function elementRows(structure, typeLinks) {
  const fhirPathPrimitives = new Map([
    ['http://hl7.org/fhirpath/System.Boolean', 'boolean'],
    ['http://hl7.org/fhirpath/System.Decimal', 'decimal'],
    ['http://hl7.org/fhirpath/System.Integer', 'integer'],
    ['http://hl7.org/fhirpath/System.String', 'string'],
  ]);
  return (structure.snapshot?.element ?? [])
    .filter((element) => element.path?.startsWith(`${structure.type}.`)
      && element.path.slice(structure.type.length + 1).indexOf('.') === -1)
    .map((element) => {
      const name = element.path.slice(structure.type.length + 1);
      const types = (element.type ?? [])
        .map((type) => fhirPathPrimitives.get(type.code) || type.code)
        .filter(Boolean)
        .map((type) => typeLink(type, typeLinks))
        .join(', ');
      const anchor = `element-${safeSlug(name)}`;
      return `| <span id="${anchor}"></span>\`${cell(name)}\` | ${types || typeLink('BackboneElement', typeLinks)} | \`${cell(element.min ?? 0)}..${cell(element.max ?? '1')}\` | ${cell(element.short || element.definition || '')} |`;
    });
}

function searchRows(resourceName, searchParameters) {
  return searchParameters
    .filter((parameter) => parameter.base?.includes(resourceName) && parameter.code)
    .sort((left, right) => left.code.localeCompare(right.code))
    .map((parameter) => `| \`${cell(parameter.code)}\` | ${cell(parameter.type || '—')} | ${cell(parameter.description || '')} |`);
}

function renderResource(structure, searchParameters, typeLinks) {
  const resourceName = structure.type;
  const displayName = structure.title || resourceName;
  const description = (structure.description || structure.purpose || `${displayName} resource in FHIR R4.`)
    .replace(/\s+/g, ' ')
    .trim();
  const pathName = `/fhir/R4/${resourceName}`;
  const interactions = [
    ['Read', 'GET', `${pathName}/[id]`],
    ['Vread', 'GET', `${pathName}/[id]/_history/[vid]`],
    ['Update', 'PUT', `${pathName}/[id]`],
    ['Patch', 'PATCH', `${pathName}/[id]`],
    ['Delete', 'DELETE', `${pathName}/[id]`],
    ['Create', 'POST', pathName],
    ['Search', 'GET', pathName],
    ['History', 'GET', `${pathName}/[id]/_history`],
  ];
  const fields = elementRows(structure, typeLinks);
  const parameters = searchRows(resourceName, searchParameters);
  const slug = safeSlug(resourceName);

  return `---
title: ${JSON.stringify(displayName)}
slug: /api/fhir/r4/${slug}
sidebar_label: ${JSON.stringify(displayName)}
description: ${JSON.stringify(description.slice(0, 250))}
---

# ${displayName}

${description}

These interaction paths describe standard FHIR R4 patterns. Availability can depend on the API capabilities enabled for your Ovok project.

| **Interaction** | **Method** | **Path** |
| --- | --- | --- |
${interactions.map(([name, method, path]) => `| ${name} | \`${method}\` | \`${path}\` |`).join('\n')}

## Top-level elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
${fields.length ? fields.join('\n') : '| — | — | — | No top-level elements are listed in the package snapshot. |'}

## Resource-specific search parameters

| **Parameter** | **Type** | **Description** |
| --- | --- | --- |
${parameters.length ? parameters.join('\n') : '| — | — | No resource-specific search parameters are listed in the package. |'}

## Reference

Official FHIR R4 spec: [${displayName}](https://hl7.org/fhir/R4/${resourceName.toLowerCase()}.html).  
Maturity: ${fmmValue(structure)}.
`;
}

function elementGroup(structure) {
  if (structure.kind === 'primitive-type') return 'primitive';
  if (structure.kind === 'complex-type') return 'complex';
  return 'foundation';
}

function elementTypePath(structure) {
  return `/fhir-elements/${elementGroup(structure)}/${safeSlug(structure.type)}`;
}

function elementReference(structure) {
  if (structure.kind === 'resource') {
    return `https://hl7.org/fhir/R4/resource.html#${structure.type}`;
  }
  return `https://hl7.org/fhir/R4/datatypes.html#${structure.type}`;
}

function renderElementType(structure, typeLinks) {
  const name = structure.title || structure.type;
  const description = (structure.description || structure.purpose || `${name} is a FHIR R4 data type.`)
    .replace(/\s+/g, ' ')
    .trim();
  const fields = elementRows(structure, typeLinks);
  const kind = structure.kind === 'primitive-type'
    ? 'Primitive data type'
    : structure.kind === 'complex-type'
      ? 'Complex data type'
      : 'Foundation resource model';
  const slug = elementTypePath(structure);

  return `---
title: ${JSON.stringify(name)}
slug: ${slug}
sidebar_label: ${JSON.stringify(name)}
description: ${JSON.stringify(description.slice(0, 250))}
---

# ${name}

${description}

${kind} in FHIR R4. Maturity: ${fmmValue(structure)}.

## Elements

| **Element** | **Type** | **Cardinality** | **Description** |
| --- | --- | --- | --- |
${fields.length ? fields.join('\n') : '| — | — | — | No child elements are listed in the package snapshot. |'}

## Reference

Official FHIR R4 specification: [${name}](${elementReference(structure)}).
`;
}

function renderResourceIndex(resources) {
  const resourceLinks = resources
    .filter((resource) => ['Patient', 'Medication', 'Device', 'Observation', 'Procedure', 'CarePlan', 'Encounter'].includes(resource.type))
    .map((resource) => `- [${resource.type}](/api/fhir/r4/${safeSlug(resource.type)}) — ${cell(resource.description || resource.purpose || '')}`)
    .join('\n');

  return `---
title: FHIR resources
slug: /api/fhir/r4
sidebar_label: FHIR resources
description: Detailed FHIR R4 resource reference for structure, interactions, search, and maturity.
---

# FHIR resources

FHIR R4 organizes clinical and administrative information into typed resources. Each resource has a defined structure, cardinalities, data types, and standard interactions. Ovok exposes FHIR resource APIs for application workflows; the exact interactions available to a project are determined by its API capabilities.

This reference is generated from the official HL7 FHIR R4 core definitions package, release 4.0.1. It covers **${resources.length} concrete resource definitions**, including each resource's purpose, standard interaction paths, top-level elements, resource-specific search parameters, and maturity level.

## Choose a resource

Start with the records most commonly used in remote monitoring and care applications:

${resourceLinks}

The sidebar contains the complete alphabetized resource list.

## How to read a resource page

### Resource structure

Each resource is defined by elements. A page lists the top-level elements, their types, cardinalities, and short descriptions. For example, a \`Patient\` can have multiple identifiers and names, while an \`Observation\` has a required status and code and may carry a value, subject, device, and reference range. Follow linked data types to the [FHIR Elements](/fhir-elements) reference.

### Cardinality

Cardinality states how many times an element can appear. \`0..1\` is optional and singular, \`1..1\` is required and singular, \`0..*\` is optional and repeating, and \`1..*\` is required and repeating. A choice element such as \`value[x]\` means one of the listed types is used in a resource instance.

### Interactions

FHIR defines a REST interaction pattern for reading, creating, updating, deleting, searching, and reading history. Resource pages show the corresponding R4 route shape using \`[id]\` and \`[vid]\` placeholders. The table documents the FHIR pattern; check your project's capability statement before relying on a particular interaction.

### Search parameters

FHIR search uses named parameters defined for each resource. The generated page lists the parameter name, FHIR search type, and definition from the R4 package. Server support can be narrower than the specification, and search modifiers or chained searches should be checked against the Ovok API capabilities.

## Specification maturity

Each resource page reports the maturity level supplied by HL7. Maturity ranges from Draft through Trial Use levels to Normative; it describes the specification's maturity, not Ovok certification or project readiness.

## Source and version

The pages are synchronized from [HL7's FHIR R4 core package](https://hl7.org/fhir/R4/downloads.html), version 4.0.1. Refer to the [official FHIR R4 specification](https://hl7.org/fhir/R4/) for normative definitions and implementation guidance.
`;
}

function renderElementsIndex(elementTypes) {
  const sections = [
    ['primitive', 'Primitive types'],
    ['complex', 'Complex types'],
    ['foundation', 'Foundation models'],
  ].map(([group, label]) => {
    const items = elementTypes.filter((structure) => elementGroup(structure) === group);
    if (!items.length) return '';
    return `## ${label}\n\n${items.map((structure) => {
      const name = structure.title || structure.type;
      const description = cell(structure.description || structure.purpose || '');
      return `- [${name}](${elementTypePath(structure)}) — ${description}`;
    }).join('\n')}`;
  }).filter(Boolean).join('\n\n');

  return `---
title: FHIR Elements
slug: /fhir-elements
sidebar_label: FHIR Elements
description: FHIR R4 primitive and complex data type reference generated from the official HL7 package.
---

# FHIR Elements

FHIR resources are built from reusable primitive and complex data types. This reference is generated from every canonical primitive type, complex type, and abstract resource foundation in the official HL7 FHIR R4 core package. Each page lists its child elements, type links, cardinality, definition, and official specification reference.

Use the links below or expand **FHIR Elements** in the sidebar to browse the definitions.

${sections}

For complete resource structures and search parameters, see [FHIR resources](/api/fhir/r4).
`;
}

async function syncArchive() {
  if (cachedOnly) {
    if (!existsSync(archivePath)) throw new Error(`Cached package not found: ${archivePath}`);
    return;
  }

  const response = await fetch(packageUrl, { redirect: 'follow' });
  if (!response.ok) throw new Error(`FHIR package download failed: ${response.status} ${response.statusText}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  mkdirSync(schemasDir, { recursive: true });
  writeFileSync(archivePath, bytes);
}

await syncArchive();

const tempDir = mkdtempSync(join(repoRoot, '.fhir-r4-sync-'));
try {
  execFileSync('tar', ['-xzf', archivePath, '-C', tempDir], { stdio: 'ignore' });
  const index = readJson(join(tempDir, 'package', '.index.json'));
  const resources = [];
  const searchParameters = [];
  const elementTypes = [];

  for (const entry of index.files ?? []) {
    if (!entry.filename?.endsWith('.json')) continue;
    const filename = entry.filename;
    if (entry.resourceType !== 'StructureDefinition' && entry.resourceType !== 'SearchParameter') continue;
    const sourcePath = join(tempDir, 'package', filename);
    const resource = readJson(sourcePath);
    if (entry.resourceType === 'StructureDefinition'
      && resource.type
      && resource.url === `http://hl7.org/fhir/StructureDefinition/${resource.type}`) {
      if (resource.kind === 'resource' && resource.abstract !== true) {
        resources.push(resource);
      } else if (resource.kind === 'primitive-type' || resource.kind === 'complex-type'
        || (resource.kind === 'resource' && resource.abstract === true)) {
        elementTypes.push(resource);
      }
    } else if (entry.resourceType === 'SearchParameter') {
      searchParameters.push(resource);
    }
  }

  resources.sort((left, right) => left.type.localeCompare(right.type));
  elementTypes.sort((left, right) => left.type.localeCompare(right.type));
  searchParameters.sort((left, right) => left.code.localeCompare(right.code));
  mkdirSync(resourcesDir, { recursive: true });

  const typeLinks = new Map(elementTypes.map((structure) => [structure.type, elementTypePath(structure)]));
  writeIfChanged(join(r4DocsDir, 'index.mdx'), renderResourceIndex(resources));

  const desiredFiles = new Set();
  for (const structure of resources) {
    const filePath = join(resourcesDir, `${safeSlug(structure.type)}.mdx`);
    desiredFiles.add(filePath);
    writeIfChanged(filePath, renderResource(structure, searchParameters, typeLinks));
  }

  for (const filename of readdirSync(resourcesDir)) {
    const path = join(resourcesDir, filename);
    if (filename.endsWith('.mdx') && !desiredFiles.has(path)) rmSync(path);
  }

  writeIfChanged(join(elementsDir, 'index.mdx'), renderElementsIndex(elementTypes));
  const desiredElementFiles = new Set();
  for (const structure of elementTypes) {
    const groupDir = join(elementsDir, elementGroup(structure));
    mkdirSync(groupDir, { recursive: true });
    const filePath = join(groupDir, `${safeSlug(structure.type)}.mdx`);
    desiredElementFiles.add(filePath);
    writeIfChanged(filePath, renderElementType(structure, typeLinks));
  }
  for (const group of elementGroups) {
    const groupDir = join(elementsDir, group);
    if (!existsSync(groupDir)) continue;
    for (const filename of readdirSync(groupDir)) {
      const path = join(groupDir, filename);
      if (filename.endsWith('.mdx') && !desiredElementFiles.has(path)) rmSync(path);
    }
  }

  const hash = createHash('sha256').update(readFileSync(archivePath)).digest('hex');
  writeIfChanged(join(schemasDir, 'README.md'), `# FHIR R4 schema source\n\nThis directory contains the official HL7 FHIR R4 core package archive used to generate resource references and FHIR element pages.\n\n- Source: [HL7 FHIR R4 downloads](https://hl7.org/fhir/R4/downloads.html)\n- Package: [hl7.fhir.r4.core](https://hl7.org/fhir/R4/hl7.fhir.r4.core.tgz)\n- Release: 4.0.1\n- SHA-256: \`${hash}\`\n\nThe scheduled GitHub Action refreshes this archive and regenerates the pages. Resource interaction paths are reference templates; confirm endpoint availability against the Ovok API capability statement for the target project.\n`);

  console.log(`Synced ${resources.length} FHIR R4 resources, ${elementTypes.length} FHIR element definitions, and ${searchParameters.length} search parameters.`);
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}
