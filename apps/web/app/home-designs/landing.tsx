import { componentHref } from '../../lib/catalogue-search';
import { catalogueEntries } from '../../lib/catalogue';
import { HomeComponentPreview } from '../components/home-component-preview';
import { SiteHeader } from '../components/site-header';
import styles from '../home.module.css';
import { getHomeExamples, homeDesigns, usesDarkPreviews } from './designs';
import { HeroArt } from './hero-art';
import { CodeExample } from '../mcp/code-example';
import { endpoint } from '../mcp/endpoint';

const connectHref = '/mcp/setup';

export function Landing({
  design,
  review = false,
}: {
  design: (typeof homeDesigns)[number];
  review?: boolean;
}) {
  const dark = usesDarkPreviews(design);

  return (
    <div className={styles.page} data-design={design.id}>
      <SiteHeader activeSection={review ? undefined : 'product'} />
      {review && (
        <nav className={styles.designPicker} aria-label="Homepage concepts">
          {homeDesigns.map(({ id, name }) => (
            <a key={id} href={`/home-designs?design=${id}`} aria-current={id === design.id ? 'page' : undefined}>
              {name}
            </a>
          ))}
        </nav>
      )}
      <main className={styles.stage} id="top">
        <section className={styles.lead} aria-labelledby="home-title">
          <h1 id="home-title">{design.headline[0]} <span>{design.headline[1]}</span></h1>
          <p>{design.description}</p>
          {!review && <CodeExample label="MCP server URL" code={endpoint} />}
          <div className={styles.actions} id="docs">
            <a className={styles.primary} href="/components">Browse components</a>
            <a className={styles.secondary} href={connectHref}>Connect to MCP</a>
          </div>
        </section>

        <HeroArt design={design.id} />

        <section className={styles.showcase} id="components" aria-label="Try the components">
          <div className={styles.exampleHeading}>
            <h2>Try the components</h2>
            <a href="/components">View all {catalogueEntries.length}</a>
          </div>
          <div className={styles.examples}>
            {getHomeExamples(design).map((component) => (
              <article className={styles.example} key={component.previewId}>
                <h3><a href={componentHref(component.publicSlug)}>{component.name}<span aria-hidden="true">↗</span></a></h3>
                <div className={styles.demo}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- Local still until its live demo is ready. */}
                  <img alt="" width={480} height={280} src={`/homepage-scenes/previews/${component.previewId}.webp`} />
                  <HomeComponentPreview priority component={component} dark={dark} example="homepage" size="card" />
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer} id="how-it-works">
        <div><a href="/mcp/setup">MCP setup</a><span>Codex, Claude Code &amp; Cursor</span></div>
        <nav aria-label="Footer navigation"><a href="/guides">Guides</a><a href="/blog">Blog</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="#privacy-preferences">Privacy preferences</a></nav>
      </footer>
    </div>
  );
}
