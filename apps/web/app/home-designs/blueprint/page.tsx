import { ArrowRight, ArrowUpRight, PanelsTopLeft, SlidersHorizontal, ToggleRight } from 'lucide-react';
import { catalogueEntries } from '../../../lib/catalogue';
import { connectHref, Frame } from '../concepts/frame';
import { selection } from '../concepts/selection';
import { Model } from './model';
import styles from './blueprint.module.css';

export const metadata = { title: 'Blueprint · Rendyn', robots: { index: false, follow: false } };

const parts = ['tabs', 'range-slider', 'switch'].map(selection);
const icons = [PanelsTopLeft, SlidersHorizontal, ToggleRight];

export default function Blueprint() {
  return (
    <Frame design="blueprint">
      <section className={styles.field}>
        <div className={styles.hero}>
          <div className={styles.lead}>
            <h1>Inside the<br />interface<span>.</span></h1>
            <p>See how three controls fit together. Try the panel, then explore the source for all {catalogueEntries.length} free React components.</p>
            <div className={styles.actions}>
              <a href="/components">Browse components <ArrowRight size={17} /></a>
              <a href={connectHref}>Connect to MCP</a>
            </div>
          </div>
          <Model />
        </div>
      </section>
      <section className={styles.parts} aria-label="Explore related components">
        {parts.map(({ name, href }, index) => {
          const Icon = icons[index];
          return (
            <a key={name} href={href}>
              <Icon strokeWidth={1.4} size={30} />
              <span><small>Part 0{index + 1}</small>{name}</span>
              <ArrowUpRight size={19} />
            </a>
          );
        })}
      </section>
    </Frame>
  );
}
