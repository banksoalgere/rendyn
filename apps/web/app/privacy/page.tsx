import { PageIntro } from '../components/page-intro';
import '../globals.css';
import { pageMetadata } from '../../lib/seo';
import { SiteFooter } from '../components/site-footer';
import { SiteHeader } from '../components/site-header';
import styles from '../components/product-docs.module.css';

export const metadata = pageMetadata(
  'Privacy Notice | Rendyn',
  'How Rendyn handles account and tool data when you connect to Claude or another MCP client.',
  '/privacy',
);

export default function ConnectorPrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageIntro label="Legal" title="Privacy notice" stickers={['toggle', 'window']} />
        <div className={styles.document}>
          <p>Archea Dynamics Limited (UK company number 15791014) operates Rendyn. Our registered office is 71–75 Shelton Street, Covent Garden, London WC2H 9JQ, United Kingdom. This notice covers the website, Rendyn sign-in and use of the Rendyn connector with Claude or another MCP client.</p>

          <h2>What we use and why</h2>
          <ul>
            <li><strong>Account and connection details.</strong> We use your email address, account ID and sign-in and authorization records to create and protect your account, deliver sign-in codes and verify that you approved the client’s access. If you choose Google sign-in, Google shares the profile details permitted by that sign-in.</li>
            <li><strong>Tool inputs.</strong> The connector receives the arguments your client sends with a tool call, such as your search brief, category or component ID. Rendyn uses them to search its catalogue and return matches, previews or source. The tools have no access to your chat history, memory, uploaded files or project files.</li>
            <li><strong>Service diagnostics.</strong> Cloudflare processes connection details such as request URLs, timing and status to host the connector, diagnose failures and protect the service. Rendyn’s tool handlers do not intentionally log the search brief or use it to build a profile.</li>
          </ul>

          <h2>Optional website tracking</h2>
          <p>With your permission, PostHog measures page visits and interactions and records sessions with text and inputs masked. Separately, you can allow Google Ads to use cookies and ad click IDs to measure whether an ad led to a signup or a component source copy. <a href="https://policies.google.com/technologies/partner-sites">How Google uses partner site data</a>.</p>
          <p>We store your choices in this browser. To change or withdraw permission, open <a href="#privacy-preferences">Privacy preferences</a> and save your choices or select Decline all.</p>

          <h2>Who processes the data</h2>
          <p>Supabase provides authentication and stores account and authorization records. Cloudflare hosts the connector and delivers email sign-in codes. Google processes sign-in if you choose that option. Your MCP client handles your conversation and the tool results under its own privacy terms. See <a href="https://www.anthropic.com/legal/privacy">Anthropic’s privacy policy</a> if you use Claude.</p>

          <h2>How long we keep it</h2>
          <p>Rendyn keeps account records while your account is open. We use authorization records to manage the connection and retain them as needed to resolve security or account issues. Search results are eligible for reuse for 60 seconds in a bounded in-memory cache. Cache entries can remain in memory until replaced, evicted or cleared when the server process ends. Search briefs are not written to a Rendyn database. Cloudflare’s built-in Workers logs and traces are retained for up to seven days.</p>

          <h2>Your choices and contact details</h2>
          <p>Remove Rendyn in Claude’s connector settings to stop using the connection. For privacy questions, account deletion, or to ask to access or correct your data, email <a href="mailto:privacy@rendyn.dev">privacy@rendyn.dev</a>. If you’re in the UK, you can also <a href="https://ico.org.uk/make-a-complaint/">raise a concern with the Information Commissioner’s Office</a>. For product or security issues, email <a href="mailto:support@rendyn.dev">support@rendyn.dev</a>.</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
