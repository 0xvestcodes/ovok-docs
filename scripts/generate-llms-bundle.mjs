#!/usr/bin/env node
/**
 * Generate LLM-friendly documentation entry points from the production docs.
 *
 * - /llms.txt is the site-wide guide and complete documentation index.
 * - /llms-full.txt contains every page as Markdown.
 * - /:doc-path/llms.txt contains the corresponding page as Markdown.
 * - /llms/:doc-path.md remains the raw Markdown mirror used by Copy for AI.
 *
 * Run before starting, building, or deploying the documentation site.
 */

import {
  readFileSync, writeFileSync, mkdirSync, existsSync,
  readdirSync, rmSync,
} from 'node:fs';
import { dirname, join, relative, sep, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(__dirname, '..');
const DOCS = join(REPO_ROOT, 'docs');
const STATIC = join(REPO_ROOT, 'static');
const OUT = join(STATIC, 'llms');
const ROOT_LLMS = join(STATIC, 'llms.txt');
const FULL_LLMS = join(STATIC, 'llms-full.txt');
const PAGE_MANIFEST = join(STATIC, 'llms-pages.json');
const SITE_URL = 'https://docs.ovok.com';
const PRODUCTION_DOCS_FOLDER = 'production';

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) out.push(full);
  }
  return out;
}

function parseFrontmatter(content) {
  const match = content.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  const raw = match?.[1] ?? '';
  const scalar = (key) => {
    const line = raw.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'));
    if (!line) return null;
    const value = line[1].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      return value.slice(1, -1);
    }
    return value || null;
  };

  return {
    slug: scalar('slug'),
    title: scalar('title'),
    description: scalar('description'),
    body: match ? content.slice(match[0].length).trim() : content.trim(),
  };
}

function humanize(value) {
  return value
    .split('/')
    .filter(Boolean)
    .at(-1)
    ?.split(/[-_]/g)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ') ?? 'Ovok Documentation';
}

function urlForDocFile(absPath, frontmatter) {
  const rel = relative(DOCS, absPath).replace(/\.(md|mdx)$/, '');
  const segments = rel.split(sep);
  const restSegments = segments[0] === PRODUCTION_DOCS_FOLDER ? segments.slice(1) : segments;

  if (frontmatter.slug) {
    const slug = frontmatter.slug.replace(/^['"]|['"]$/g, '').trim();
    const normalized = slug.startsWith('/') ? slug : `/${slug}`;
    return normalized === '/' ? '/' : normalized.replace(/\/$/, '');
  }

  return `/${restSegments.join('/')}`;
}

function titleFor(frontmatter, body, url) {
  const heading = body.match(/^#\s+(.+)$/m)?.[1]?.trim();
  return frontmatter.title || heading || humanize(url);
}

function canonicalUrl(url) {
  return url === '/' ? `${SITE_URL}/` : `${SITE_URL}${url}`;
}

function markdownUrlFor(url) {
  if (url === '/') return `${SITE_URL}/llms/index.md`;
  return `${SITE_URL}/llms${url}.md`;
}

function pageLlmsUrlFor(url) {
  return url === '/' ? `${SITE_URL}/llms.txt` : `${SITE_URL}${url}/llms.txt`;
}

function pageLlmsPathFor(url) {
  // The root route uses /llms.txt as the site index; all other docs get a
  // sibling file under their own public path.
  if (url === '/') return ROOT_LLMS;
  const route = url.replace(/^\/+|\/+$/g, '');
  const output = resolve(STATIC, route, 'llms.txt');
  if (!output.startsWith(`${resolve(STATIC)}${sep}`)) {
    throw new Error(`Unsafe docs route while generating llms.txt: ${url}`);
  }
  return output;
}

function stripMatchingPageHeading(body, title) {
  const heading = body.match(/^#\s+(.+)\r?\n(?:\r?\n)?/);
  if (!heading || heading[1].trim() !== title) return body;
  return body.slice(heading[0].length).trim();
}

function normalizeLlmText(text) {
  // Markdown source may use trailing spaces for rendered line breaks. Plain
  // text exports do not need them, and stripping them keeps generated files
  // clean for downstream indexing and diffs.
  return text.split(/\r?\n/).map((line) => line.trimEnd()).join('\n');
}

function markdownForPage(doc) {
  const body = stripMatchingPageHeading(doc.body, doc.title);
  return normalizeLlmText([
    `# ${doc.title}`,
    '',
    `Canonical page: ${canonicalUrl(doc.url)}`,
    `Source Markdown: ${markdownUrlFor(doc.url)}`,
    '',
    doc.description ? doc.description : null,
    doc.description ? '' : null,
    body,
    '',
  ].filter((line) => line !== null).join('\n'));
}

function sectionForUrl(url) {
  const section = url.split('/').filter(Boolean)[0];
  if (!section) return 'Start here';

  const labels = {
    api: 'API references',
    authentication: 'Authentication',
    cms: 'CMS',
    'email-templates': 'Email templates',
    'fhir-basics': 'FHIR basics',
    'fhir-elements': 'FHIR elements',
    guides: 'Guides',
    invitations: 'Invitations',
    'native-sdk': 'Native SDK',
    primitives: 'Ovok primitives',
    signals: 'Signals',
    'settings-and-features': 'Settings and features',
    'video-calls': 'Video calls',
    'web-sdk': 'Web SDK',
    'working-with-ai-agents': 'Working with AI agents',
  };

  return labels[section] || humanize(section);
}

function rootIndex(docs, fullBundleSize) {
  const groups = new Map();
  for (const doc of docs) {
    const section = sectionForUrl(doc.url);
    if (!groups.has(section)) groups.set(section, []);
    groups.get(section).push(doc);
  }

  const lines = [
    '# Ovok Documentation for AI Agents',
    '',
    '> Official Ovok product and API documentation, generated from the published docs source.',
    '',
    '## How to use this index',
    '',
    '- Start with the page that matches the task. Follow its related links for prerequisites, errors, and connected workflows.',
    '- Each documentation page has a Markdown copy at its own `/path/llms.txt` URL. The homepage content is included below.',
    '- [Download the full documentation as one Markdown file](/llms-full.txt). The page list is also available as [JSON](/llms/manifest.json).',
    '- Raw Markdown copies used by the site’s Copy for AI action are available under `/llms/`.',
    '',
    '## Guidance for agents',
    '',
    '- For coding tasks, read [Working with AI Agents](https://docs.ovok.com/working-with-ai-agents) and install the [Ovok skill](https://github.com/Actimi/ovok-landing/tree/main/skills/ovok) with `npx skills add Actimi/ovok-landing --skill ovok`.',
    '- Before editing, inspect the application repository, its instructions, and its existing patterns. Identify the workflow and environment, then read the relevant page-specific docs linked below.',
    '- Treat these docs as the public product contract. Verify exact routes, FHIR versions, request and response fields, defaults, and errors; do not infer behavior from a name.',
    '- Use the API environment documented for the task. For examples, use `https://api.sandbox.ovok.com` unless another environment is requested.',
    '- Distinguish standard FHIR behavior from Ovok-specific operations.',
    '- The OVOK Console is for project administration such as settings, features, email templates, CMS content, billing, and access. Use documented APIs and SDKs for application integrations.',
    '- Protect patient and project boundaries. Keep PHI, access tokens, and credentials out of prompts, client code, test fixtures, and logs.',
    '- Ovok is not a certified medical-device platform. In the integrated Signals workflow, vital-sign data is sent to Signals for alert evaluation; consult the Signals docs for the current product and regulatory boundaries.',
    '',
    '## Welcome to Ovok',
    '',
  ];

  const welcomeDoc = docs.find((doc) => doc.url === '/');
  if (welcomeDoc) {
    lines.push(
      `Canonical page: ${canonicalUrl('/')}`,
      `Markdown copy: ${markdownUrlFor('/')}`,
      '',
      welcomeDoc.description,
      '',
      stripMatchingPageHeading(welcomeDoc.body, welcomeDoc.title),
      '',
    );
  } else {
    lines.push(`Read the published [Ovok documentation](${SITE_URL}/).`, '');
  }

  lines.push(
    '## Documentation by topic',
    '',
  );

  for (const [section, entries] of [...groups.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    lines.push(`### ${section}`, '');
    for (const doc of entries) {
      if (doc.url === '/') {
        lines.push(`- [${doc.title}](${canonicalUrl('/')}) — [Markdown](${markdownUrlFor('/')})`);
        continue;
      }
      const suffix = doc.description ? ` — ${doc.description}` : '';
      lines.push(`- [${doc.title}](${canonicalUrl(doc.url)}) · [AI-readable page](${pageLlmsUrlFor(doc.url)})${suffix}`);
    }
    lines.push('');
  }

  lines.push(`Full bundle size: ${fullBundleSize.toLocaleString('en')} characters.`, '');
  return `${normalizeLlmText(lines.join('\n').replace(/\n{3,}/g, '\n\n').trim())}\n`;
}

function readPreviousPageUrls() {
  if (!existsSync(PAGE_MANIFEST)) return [];
  try {
    const parsed = JSON.parse(readFileSync(PAGE_MANIFEST, 'utf8'));
    return Array.isArray(parsed) ? parsed.filter((value) => typeof value === 'string') : [];
  } catch {
    return [];
  }
}

function writeIfChanged(path, content, written = null) {
  written?.add(path);
  if (existsSync(path)) {
    try { if (readFileSync(path, 'utf8') === content) return false; } catch { /* fall through */ }
  }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  return true;
}

function sweepOrphans(dir, written) {
  if (!existsSync(dir)) return 0;
  let removed = 0;
  const stack = [dir];
  while (stack.length) {
    const cur = stack.pop();
    let entries;
    try { entries = readdirSync(cur, { withFileTypes: true }); } catch { continue; }
    for (const ent of entries) {
      const full = join(cur, ent.name);
      if (ent.isDirectory()) stack.push(full);
      else if (!written.has(full)) {
        try { rmSync(full); removed++; } catch { /* ignore a concurrently removed file */ }
      }
    }
  }
  return removed;
}

const writtenRawMarkdown = new Set();
mkdirSync(OUT, { recursive: true });

const docs = walk(join(DOCS, PRODUCTION_DOCS_FOLDER)).map((file) => {
  const content = readFileSync(file, 'utf8');
  const frontmatter = parseFrontmatter(content);
  const url = urlForDocFile(file, frontmatter);
  return {
    file,
    url,
    title: titleFor(frontmatter, frontmatter.body, url),
    description: frontmatter.description || '',
    body: frontmatter.body,
  };
}).sort((a, b) => a.url.localeCompare(b.url));

const byUrl = new Map();
for (const doc of docs) {
  const existing = byUrl.get(doc.url);
  if (existing) {
    throw new Error(`Duplicate docs URL ${doc.url}: ${existing.file} and ${doc.file}`);
  }
  byUrl.set(doc.url, doc);
}

for (const doc of docs) {
  const rawPath = doc.url === '/'
    ? join(OUT, 'index.md')
    : join(OUT, `${doc.url.replace(/^\//, '')}.md`);
  writeIfChanged(rawPath, readFileSync(doc.file, 'utf8'), writtenRawMarkdown);

  if (doc.url !== '/') {
    writeIfChanged(pageLlmsPathFor(doc.url), markdownForPage(doc));
  }
}

const sortedUrls = docs.map((doc) => doc.url);
writeIfChanged(join(OUT, 'manifest.json'), JSON.stringify(sortedUrls, null, 2), writtenRawMarkdown);

const currentPageUrls = sortedUrls.filter((url) => url !== '/');
const currentPageSet = new Set(currentPageUrls);
for (const oldUrl of readPreviousPageUrls()) {
  if (currentPageSet.has(oldUrl) || oldUrl === '/') continue;
  const oldPath = pageLlmsPathFor(oldUrl);
  if (existsSync(oldPath)) rmSync(oldPath);
}
writeIfChanged(PAGE_MANIFEST, JSON.stringify(currentPageUrls, null, 2));

const fullBundle = [
  '# Ovok Documentation — Full Markdown',
  '',
  `This file contains ${docs.length} published Ovok documentation pages. For an individual page, use that page's llms.txt URL.`,
  '',
  ...docs.flatMap((doc) => [
    '---',
    '',
    `# ${doc.title}`,
    '',
    `Canonical page: ${canonicalUrl(doc.url)}`,
    '',
    doc.description ? `${doc.description}\n` : '',
    stripMatchingPageHeading(doc.body, doc.title),
    '',
  ]),
].join('\n').replace(/\n{3,}/g, '\n\n').trim();
const normalizedFullBundle = `${normalizeLlmText(fullBundle)}\n`;

writeIfChanged(FULL_LLMS, normalizedFullBundle);
writeIfChanged(ROOT_LLMS, rootIndex(docs, normalizedFullBundle.length));

const removedRaw = sweepOrphans(OUT, writtenRawMarkdown);
console.log(
  `LLMs docs → ${docs.length} pages, ${currentPageUrls.length} page-specific files, full bundle ${normalizedFullBundle.length.toLocaleString('en')} chars${removedRaw ? `; removed ${removedRaw} stale raw file${removedRaw === 1 ? '' : 's'}` : ''}`,
);
