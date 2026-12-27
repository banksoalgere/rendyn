import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { catalogueEntries } from '../../../lib/catalogue';
import { connectHref, Frame } from '../concepts/frame';
import { Copy } from './copy';
import { Sculpture } from './sculpture';
import styles from './signal.module.css';

export const metadata = { title: 'Signal · Rendyn MCP', robots: { index: false, follow: false } };

const clients = [
  ['claude-code', 'Claude Code'],
  ['cursor', 'Cursor'],
  ['codex', 'Codex'],
];

const example = 'Use Rendyn to find a keyboard-friendly command palette. Show me the preview and the dependencies before you add it to my project.';

export default function Signal() {
  return (
    <Frame design="signal">
      <section className={styles.hero}>
        <div className={styles.copy}>
          <h1>Give your agent<br /><span>an eye for UI.</span></h1>
          <p>Connect Rendyn through MCP. Your coding agent can search {catalogueEntries.length} React components, compare previews and get the full source.</p>
          <div className={styles.actions}>
            <a href={connectHref}>Connect to MCP <ArrowUpRight size={18} /></a>
            <Copy label="Copy MCP URL" value="https://mcp.rendyn.dev/mcp" />
          </div>
        </div>
        <Sculpture />
      </section>
      <section className={styles.clients} aria-label="Supported clients">
        <h2>Works with</h2>
        {clients.map(([id, name]) => (
          <span key={id}>
            {/* eslint-disable-next-line @next/next/no-img-element -- Small, locally hosted SVG marks. */}
            <img src={`/agent-logos/${id}.svg`} alt="" width={30} height={30} />{name}
          </span>
        ))}
      </section>
      <section className={styles.example}>
        <div>
          <h2>Try it in your editor</h2>
          <a href="/components">Browse the library <ArrowRight size={17} /></a>
        </div>
        <div className={styles.prompt}>
          <p>{example}</p>
          <Copy label="Copy prompt" value={example} />
        </div>
      </section>
    </Frame>
  );
}
