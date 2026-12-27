/* eslint-disable @next/next/no-html-link-for-pages -- Vinext can hydrate next/link from a second React context; native anchors avoid that runtime failure. */
import { Brand } from './brand';
import styles from './site-shell.module.css';

const footerGroups = [
  {
    title: 'Product',
    links: [['Overview', '/'], ['Components', '/components'], ['MCP setup', '/mcp/setup'], ['Free access', '/pricing']],
  },
  {
    title: 'Explore',
    links: [['AI agent UI', '/collections/ai-agent-ui'], ['Animated React components', '/collections/animated-react-components'], ['All interaction components', '/components?category=motion'], ['Product blocks', '/components?category=blocks']],
  },
  {
    title: 'Resources',
    links: [
      ['All guides', '/guides'],
      ['Connect Rendyn to Claude', '/mcp/claude'],
      ['Blog', '/blog'],
    ],
  },
];

export function FinalCallToAction() {
  return (
    <section className="final-cta grid-field" id="connect-mcp">
      <div className="final-cta-card">
        <p className="eyebrow">Your agent&apos;s design upgrade</p>
        <h2>Give your agent<br />taste.</h2>
        <p>The best way to use Rendyn is through MCP. Give your agent the catalogue, previews and complete source, right where you build. Free, with no card needed.</p>
        <div>
          <a className="button" href="/components">Browse components <span aria-hidden="true">↗</span></a>
          <a className="button button--cream" href="/mcp/setup">Connect to MCP</a>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
      <div className={styles.footerTop}>
        <Brand label="Back to Rendyn home" />
        <p>A curated component catalogue for the coding agents you already use.</p>
      </div>
      <div className={styles.footerLinks}>
        {footerGroups.map((group) => (
          <div key={group.title}>
            <span>{group.title}</span>
            {group.links.map(([label, href]) => (
              <a href={href} key={label}>{label}</a>
            ))}
          </div>
        ))}
      </div>
      <div className={styles.footerBottom}><span>© 2026 Rendyn</span><a href="/privacy">Privacy</a><a href="/terms">Terms of Service</a><a href="#privacy-preferences">Privacy preferences</a><span>React · TypeScript · Tailwind</span></div>
      </div>
    </footer>
  );
}
