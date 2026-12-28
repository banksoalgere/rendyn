import { PageIntro } from '../../components/page-intro';
import '../../globals.css';
import { pageMetadata } from '../../../lib/seo';
import { SiteFooter } from '../../components/site-footer';
import { SiteHeader } from '../../components/site-header';
import styles from '../../components/product-docs.module.css';
import { ClientSetup } from '../client-setup';
import { CodeExample } from '../code-example';
import { endpoint } from '../endpoint';

export const metadata = pageMetadata('Connect to MCP | Rendyn', 'Set up Rendyn in Claude Code, Cursor, Codex or Claude.', '/mcp/setup');

export default function SetupPage() {
  return <>
    <SiteHeader />
    <main>
      <PageIntro label="Agent setup" title="Connect to MCP" stickers={['cursor', 'toggle']}>Copy the settings for your client. When it asks for access, sign in to a free Rendyn account and approve the connection.</PageIntro>
      <div className={styles.document}>
        <CodeExample label="MCP server URL" code={endpoint} />
        <h2>Choose your coding client</h2>
        <ClientSetup />
        <p>Using Claude in a browser? <a href="/mcp/claude">Add Rendyn as a Claude connector</a>.</p>
        <p>After you connect, try “Use Rendyn to show me three navigation components with preview links.”</p>
      </div>
    </main>
    <SiteFooter />
  </>;
}
