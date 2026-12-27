import { ArrowRight, ArrowUpRight, Cable } from 'lucide-react';
import { catalogueEntries } from '../../../lib/catalogue';
import { connectHref, Frame } from '../concepts/frame';
import { Featured } from '../concepts/featured';
import { Instrument } from './instrument';
import styles from './studio.module.css';

export const metadata = { title: 'Studio · Rendyn', robots: { index: false, follow: false } };

export default function Studio() {
  return (
    <Frame design="studio">
      <section className={styles.hero}>
        <div className={styles.copy}>
          <h1>React UI that<br />feels right<span>.</span></h1>
          <p>Try {catalogueEntries.length} free React components. Copy the source code or get it directly in your editor with MCP.</p>
          <div className={styles.actions}>
            <a href="/components">Browse components <ArrowRight size={18} /></a>
            <a href={connectHref}><Cable size={18} /> Connect to MCP</a>
          </div>
        </div>
        <Instrument />
      </section>
      <section className={styles.collection}>
        <div className={styles.title}>
          <h2>Featured components</h2>
          <a href="/components">View all {catalogueEntries.length} <ArrowUpRight size={16} /></a>
        </div>
        <Featured />
      </section>
    </Frame>
  );
}
