import type { ReactNode } from 'react';
import PageJsonLd from '@site/src/components/PageJsonLd';

/**
 * App-level wrapper — Docusaurus mounts this around every route.
 * Emits per-page TechArticle JSON-LD for search engines.
 */
export default function Root({ children }: { children: ReactNode }): React.JSX.Element {
  return (
    <>
      <PageJsonLd />
      {children}
    </>
  );
}
