import path from 'node:path';
import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const DOCS_ID = 'production';
const DOCS_PATH = path.join(__dirname, 'docs', DOCS_ID);

const config: Config = {
  title: 'Ovok',
  tagline: 'The API platform for digital health teams',
  favicon: 'img/favicon.svg',

  url: 'https://docs.ovok.com',
  baseUrl: '/',
  trailingSlash: false,

  organizationName: 'Actimi',
  projectName: 'ovok-docs',

  onBrokenLinks: 'warn',

  // Rspack-based build + SWC for transforms + Lightning CSS. Cuts cold
  // route compilation from ~10s to ~1s with 270+ MDX files in the tree.
  // The v4 flag is required by faster.ssgWorkerThreads and is otherwise
  // harmless on 3.x — it's a no-op until v4 lands.
  future: {
    v4: true,
    faster: true,
  },

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
    mermaid: true,
  },

  themes: [
    '@docusaurus/theme-mermaid',
    // Local Lunr-based search. No Algolia account / approval workflow,
    // no external network hop — the index is built at `docusaurus build`
    // time and shipped statically alongside the rest of the site.
    // Indexes the public docs tree; search opens on ⌘K / Ctrl+K and
    // ranks matches against page titles, headings, and body text.
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        indexBlog: false,
        indexPages: false,
        docsRouteBasePath: ['/'],
        docsDir: [`docs/${DOCS_ID}`],
        // The production docs are mounted at the site root.
        docsPluginIdForPreferredVersion: DOCS_ID,
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        searchResultLimits: 10,
        searchBarShortcut: true,
        searchBarShortcutHint: true,
        searchBarShortcutKeymap: 'mod+k',
      },
    ],
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // Site-wide head tags only. Per-page tags (canonical, og:title,
  // og:description, twitter:card, keywords) are emitted by Docusaurus
  // automatically from each MDX file's frontmatter — duplicating them
  // here would override or shadow the per-page versions.
  headTags: [
    { tagName: 'meta', attributes: { name: 'theme-color', content: '#FEFEFF' } },
    { tagName: 'meta', attributes: { property: 'og:type', content: 'website' } },
    { tagName: 'meta', attributes: { property: 'og:site_name', content: 'Ovok' } },

    { tagName: 'link', attributes: { rel: 'preload', as: 'font', href: '/fonts/geist.woff2', type: 'font/woff2', crossorigin: 'anonymous' } },
    { tagName: 'link', attributes: { rel: 'preload', as: 'font', href: '/fonts/geist-mono.woff2', type: 'font/woff2', crossorigin: 'anonymous' } },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Ovok',
        url: 'https://docs.ovok.com',
        logo: 'https://docs.ovok.com/img/ovok-mark.svg',
        parentOrganization: { '@type': 'Organization', name: 'Actimi GmbH', url: 'https://actimi.com' },
      }),
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Ovok Docs',
        url: 'https://docs.ovok.com',
        inLanguage: 'en',
        publisher: { '@type': 'Organization', name: 'Actimi GmbH' },
        potentialAction: {
          '@type': 'SearchAction',
          target: { '@type': 'EntryPoint', urlTemplate: 'https://docs.ovok.com/search?q={query}' },
          'query-input': 'required name=query',
        },
      }),
    },
  ],

  // Font loading is moved into headTags below so the stylesheet can use
  // the rel="preload" + media="print" + onload swap pattern (loads in
  // parallel with the rest of the page instead of blocking first paint).

  presets: [
    [
      'classic',
      {
        // The docs plugin below is the only published documentation set.
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: { changefreq: 'weekly', priority: 0.7 },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: DOCS_ID,
        path: DOCS_PATH,
        routeBasePath: '/',
        sidebarPath: './sidebars/production.ts',
        lastVersion: 'current',
        versions: {
          current: { label: 'Production', path: '', badge: false },
        },
      },
    ],
  ],

  themeConfig: {
    image: 'img/ovok-social-card.png',
    metadata: [
      {
        name: 'keywords',
        content:
          'digital health, FHIR API, healthcare platform, patient apps, clinical workflows, healthcare integrations, Ovok, Actimi',
      },
      { name: 'author', content: 'Actimi GmbH' },
      { name: 'robots', content: 'index, follow' },
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    mermaid: { theme: { light: 'neutral', dark: 'dark' } },
    navbar: {
      title: '',
      logo: { alt: 'OVOK', src: 'img/ovok-mark.svg' },
      items: [
        { to: '/', label: 'Docs', position: 'left', activeBaseRegex: '^/$' },
        { to: '/guides', label: 'Guides', position: 'left' },
        { to: '/api', label: 'API References', position: 'left' },
        { type: 'docSidebar', sidebarId: 'cms', docsPluginId: DOCS_ID, label: 'CMS', position: 'left' },
        { to: '/web-sdk', label: 'Web SDK', position: 'left' },
        { to: '/native-sdk', label: 'Native SDK', position: 'left' },
        { type: 'search', position: 'right' },
      ],
    },
    footer: {
      style: 'light',
      links: [],
      copyright: `© ${new Date().getFullYear()} Actimi GmbH — Ovok is a registered trademark.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'yaml', 'typescript', 'tsx', 'http'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
