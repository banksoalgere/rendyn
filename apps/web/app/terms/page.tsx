import { PageIntro } from '../components/page-intro';
import '../globals.css';
import { pageMetadata } from '../../lib/seo';
import { SiteFooter } from '../components/site-footer';
import { SiteHeader } from '../components/site-header';
import styles from '../components/product-docs.module.css';

export const metadata = pageMetadata('Terms of Service | Rendyn', 'Terms for the Rendyn website, catalogue and MCP connector.', '/terms');

export default function TermsPage() {
  return <>
    <SiteHeader />
    <main>
      <PageIntro label="Legal" title="Terms of Service" stickers={['star', 'cursor']} />
      <div className={styles.document}>
        <p>Archea Dynamics Limited (UK company number 15791014) provides the Rendyn website, component catalogue and MCP connector. These terms apply when you use these services.</p>
        <h2>Accounts and access</h2>
        <p>You can browse and copy source without an account. To use MCP, sign in and authorize your client. Keep your sign-in codes private. Only connect clients you trust. Do not disrupt the service or try to access another person’s account.</p>
        <h2>Component licences</h2>
        <p>Each component and its dependencies have their own licence terms. Check them before use or distribution. Keep all required copyright and licence notices. Review and test the code in your project before release.</p>
        <h2>Fees</h2>
        <p>The catalogue and MCP access are free. If you previously subscribed, your subscription may still renew. <a href="/app/account">Check or cancel your subscription</a> before the next billing date.</p>
        <h2>Privacy and support</h2>
        <p>Read our <a href="/privacy">privacy notice</a>. For questions about these terms or a charge, contact <a href="mailto:support@rendyn.dev">support@rendyn.dev</a>.</p>
      </div>
    </main>
    <SiteFooter />
  </>;
}
