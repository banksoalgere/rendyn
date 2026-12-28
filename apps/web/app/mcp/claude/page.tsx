import { PageIntro } from '../../components/page-intro';
import '../../globals.css';
import { pageMetadata } from '../../../lib/seo';
import { SiteFooter } from '../../components/site-footer';
import { SiteHeader } from '../../components/site-header';
import styles from '../../components/product-docs.module.css';
import { CodeExample } from '../code-example';
import { endpoint } from '../endpoint';

export const metadata = pageMetadata(
  'Connect Rendyn to Claude | Rendyn',
  'Connect Rendyn to Claude to find React UI components, compare previews and retrieve complete source.',
  '/mcp/claude',
);

export default function ClaudeConnectorGuide() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageIntro label="Agent setup" title="Connect Rendyn to Claude" stickers={['window', 'star']}>Find React components, compare their previews and bring complete source into your project. You’ll need a Claude account that can add connectors and a free Rendyn account.</PageIntro>
        <div className={styles.document}>
          <h2>Add Rendyn</h2>
          <ol>
            <li>If Rendyn appears in Claude’s Connectors Directory, select it and choose <strong>Connect</strong>.</li>
            <li>To add it by URL, open <strong>Customize → Connectors → Add → Custom → Web</strong> in Claude. Name it <strong>Rendyn</strong> and paste this URL.
              <CodeExample label="MCP server URL" code={endpoint} />
            </li>
            <li>For a custom connection, select <strong>Sign in now</strong>. If Claude asks how to register the OAuth client, select <strong>Register automatically</strong>. Add the connector and start the connection.</li>
            <li>Sign in to Rendyn with Google or an email code. Review the connection request and select <strong>Allow access</strong> to return to Claude.</li>
          </ol>

          <h2>Try it in a chat</h2>
          <ul>
            <li>“Use Rendyn to list its UI categories and show three components from the AI agents category with preview links.”</li>
            <li>“Find a responsive bento grid for a React landing page. Use Rendyn and show the preview of the closest match.”</li>
            <li>“Get the complete source for Rendyn’s <code>magicui:bento-grid</code>, with the dependencies, setup steps and licence.”</li>
          </ul>
          <p>Rendyn reads from its component catalogue. Claude can use the returned React and TypeScript files in a project when you ask it to and give it access.</p>

          <h2>Troubleshoot a connection</h2>
          <ul>
            <li>If you can’t add a connector, check whether your Claude workspace allows custom connectors.</li>
            <li>If sign-in stalls, start the connection again from Claude. Check spam for the Rendyn email code or sign in with Google.</li>
            <li>If Claude can’t see the tools after you connect, check that Rendyn is enabled in the chat. Start a new chat or reconnect if needed.</li>
            <li>If a search comes back empty, try one specific interface need and search across all categories.</li>
          </ul>
          <p>To disconnect, remove Rendyn from <strong>Customize → Connectors</strong> in Claude.</p>
          <p>For help or to report a security issue, email <a href="mailto:support@rendyn.dev">support@rendyn.dev</a>. See the <a href="/privacy">Rendyn privacy notice</a> for how we handle your data.</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
