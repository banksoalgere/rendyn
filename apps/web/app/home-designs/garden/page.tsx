import { ArrowRight, Search } from 'lucide-react';
import { catalogueEntries } from '../../../lib/catalogue';
import { MAX_SEARCH_LENGTH } from '../../../lib/catalogue-search';
import { Frame } from '../concepts/frame';
import { Featured } from '../concepts/featured';
import { Gallery } from './gallery';
import styles from './garden.module.css';

export const metadata = { title: 'The component garden · Rendyn', robots: { index: false, follow: false } };

export default function Garden() {
  return (
    <Frame design="garden">
      <section className={styles.hero}>
        <h1>The component <em>garden</em></h1>
        <p>Explore {catalogueEntries.length} free React components. Try the live previews, copy the source or connect your coding agent.</p>
        <form className={styles.search} role="search" action="/components">
          <Search size={21} />
          <input type="search" name="q" aria-label="Search components" placeholder="Search components…" maxLength={MAX_SEARCH_LENGTH} />
          <button aria-label="Search catalogue"><ArrowRight size={20} /></button>
        </form>
      </section>
      <Gallery>
        <Featured gallery />
      </Gallery>
    </Frame>
  );
}
