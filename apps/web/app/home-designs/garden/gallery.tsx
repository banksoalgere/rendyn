'use client';

import { ArrowUpRight } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { catalogueHref, categoryLabels, type CatalogueFilters } from '../../../lib/catalogue-search';
import styles from './garden.module.css';

const categories = { all: 'Featured', ...categoryLabels };

export function Gallery({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<CatalogueFilters['category']>('all');

  return (
    <section className={styles.gallery} data-filter={active} aria-label="Featured components">
      <div className={styles.toolbar}>
        <div role="group" aria-label="Filter featured components">
          {(Object.keys(categories) as Array<keyof typeof categories>).map((id) => (
            <button key={id} aria-pressed={active === id} onClick={() => setActive(id)}>{categories[id]}</button>
          ))}
        </div>
        <a href={catalogueHref({ query: '', category: active, page: 1 })}>
          {active === 'all' ? 'All components' : 'View full category'} <ArrowUpRight size={16} />
        </a>
      </div>
      {children}
    </section>
  );
}
