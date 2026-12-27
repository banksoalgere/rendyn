import type { ReactNode } from 'react';
import { ArrowUpRight, Menu } from 'lucide-react';
import { Brand } from '../../components/brand';
import '../../globals.css';
import styles from './frame.module.css';

const concepts = {
  studio: 'Studio', signal: 'Signal', garden: 'Garden',
  vista: 'Vista', stickers: 'Sticker Sheet', blueprint: 'Blueprint',
};
export const connectHref = '/mcp/setup';

export function Frame({ design, children }: { design: keyof typeof concepts; children: ReactNode }) {
  const links = (
    <>
      <a href="/components">Components</a>
      <a href="/guides">Guides</a>
      {design === 'garden'
        ? <a href="/login">Sign in</a>
        : <a href={connectHref}>MCP setup</a>}
    </>
  );

  return (
    <div className={styles.page} data-concept={design}>
      <header className={styles.header}>
        <Brand />
        <nav className={styles.nav} aria-label="Main">{links}</nav>
        <a className={styles.login} href={design === 'garden' ? connectHref : '/login'}>
          {design === 'garden' ? 'Connect to MCP' : 'Sign in'} <ArrowUpRight size={16} />
        </a>
        <details className={styles.mobile}>
          <summary aria-label="Menu"><Menu size={21} /></summary>
          <nav aria-label="Main">{links}</nav>
        </details>
      </header>
      <main>{children}</main>
      <footer className={styles.footer}>
        <span>Rendyn · Homepage concepts</span>
        <nav aria-label="Compare homepage concepts">
          {Object.entries(concepts).map(([id, name]) => (
            <a key={id} href={`/home-designs/${id}`} aria-current={id === design ? 'page' : undefined}>{name}</a>
          ))}
        </nav>
      </footer>
    </div>
  );
}
