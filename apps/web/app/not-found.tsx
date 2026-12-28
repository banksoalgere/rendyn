import './globals.css';
import { SiteHeader } from './components/site-header';
import { SiteFooter } from './components/site-footer';
import { PageIntro } from './components/page-intro';
import styles from './components/product-docs.module.css';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageIntro label="Error 404" title="Page not found" stickers={['cursor', 'window']}>
          The page may have moved. Try the component library or read the guides.
        </PageIntro>
        <div className={styles.recovery}>
          <a className="button" href="/components">Browse components</a>
          <a className="button button--cream" href="/guides">Read guides</a>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
