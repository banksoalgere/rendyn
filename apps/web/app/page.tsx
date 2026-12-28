import type { Metadata } from 'next';
import { ArrowRight, ArrowUpRight, MousePointer2 } from 'lucide-react';
import './globals.css';
import { catalogueEntries } from '../lib/catalogue';
import { componentHref } from '../lib/catalogue-search';
import { getComponentPreview } from '../lib/component-preview';
import { homeDescription, homeStructuredData, homeTitle, pageMetadata } from '../lib/seo';
import { SiteHeader } from './components/site-header';
import { SiteFooter } from './components/site-footer';
import { HomeComponentPreview } from './components/home-component-preview';
import { ServerAddress } from './components/server-address';
import { Stickers } from './components/play-date-stickers';
import styles from './play-date.module.css';

export const metadata: Metadata = pageMetadata(homeTitle, homeDescription, '/');

const examples = [
  'cylinder-carousel',
  'magicui-globe',
  'shader-background',
  'expandable-control',
  'magicui-animated-beam',
  'morphing-modal',
].map((slug) => {
  const entry = catalogueEntries.find((component) => component.slug === slug);
  if (!entry) throw new Error(`Missing homepage component: ${slug}`);
  return getComponentPreview(entry);
});

export default function Home() {
  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData).replace(/</g, '\\u003c') }}
      />
      <SiteHeader activeSection="product" />
      <main>
        <section className={styles.hero} aria-labelledby="headline">
          <Stickers className={styles.stickers} />
          <div className={styles.copy}>
            <a className={styles.label} href="/components">
              <MousePointer2 aria-hidden="true" size={17} />
              Free React components × {catalogueEntries.length}
            </a>
            <h1 id="headline">Give your<br />agent taste.</h1>
            <p>Curated open-source and custom React components. Grab the code or connect your agent via MCP.</p>
            <div className={styles.actions}>
              <a className={styles.button} href="/components">Browse components <ArrowUpRight aria-hidden="true" size={17} /></a>
              <a className={styles.button} href="/mcp/setup">Connect to MCP <ArrowRight aria-hidden="true" size={16} /></a>
            </div>
            <ServerAddress />
          </div>
        </section>

        <section className={styles.playground} id="components" aria-labelledby="playground-title">
          <div className={styles.heading}>
            <h2 id="playground-title">Try them out.</h2>
            <a href="/components">View all {catalogueEntries.length} <ArrowUpRight aria-hidden="true" size={18} /></a>
          </div>
          <div className={styles.grid}>
            {examples.map((component, index) => (
              <article key={component.previewId} className={styles.card}>
                <h3>
                  <a href={componentHref(component.publicSlug)}>
                    {component.displayName ?? component.name}
                    <ArrowUpRight aria-hidden="true" size={20} />
                  </a>
                </h3>
                <div className={styles.preview}>
                  <HomeComponentPreview
                    component={component}
                    size="card"
                    example="homepage"
                    priority={index === 0}
                    poster={`/play-date/${component.previewId}.webp`}
                  />
                </div>
              </article>
            ))}
          </div>
          <p>Explore components from Rendyn, Magic UI, beUI and Kibo UI. Open a component for its source, dependencies and licence.</p>
        </section>

        <section className={styles.connect} id="how-it-works">
          <h2>Bring Rendyn into your editor.</h2>
          <p>Connect Claude Code, Cursor or Codex to search the library and fetch React source with MCP.</p>
          <a className={styles.button} href="/mcp/setup">Connect to MCP <ArrowRight aria-hidden="true" size={17} /></a>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
