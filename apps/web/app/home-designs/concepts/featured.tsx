import { ArrowUp, ArrowUpRight, Check, ChevronDown, CircleDashed, Plus, Star } from 'lucide-react';
import { catalogueEntries } from '../../../lib/catalogue';
import { componentHref } from '../../../lib/catalogue-search';
import styles from './featured.module.css';

const pictures = {
  'kibo-deck': (
    <span className={styles.deck}>
      <i /><i /><i />
    </span>
  ),
  'switch': <span className={styles.toggle} />,
  'magicui-animated-circular-progress-bar': (
    <span className={styles.gauge}>
      <svg viewBox="0 0 100 100" fill="none" strokeWidth={7}>
        <circle stroke="currentColor" opacity=".14" cx={50} cy={50} r={41} />
        <circle stroke="currentColor" strokeLinecap="round" cx={50} cy={50} r={41} pathLength={100} strokeDasharray="76 100" />
      </svg>
      <b>76<small>%</small></b>
    </span>
  ),
  'prompt-input': (
    <span className={styles.prompt}>
      <span>Ask anything…</span>
      <span><Plus size={17} /> <span>Auto</span> <ChevronDown size={13} /><ArrowUp size={24} /></span>
    </span>
  ),
  'kibo-rating': (
    <span className={styles.stars}>
      {[1, 2, 3, 4, 5].map((n) => <Star key={n} fill="currentColor" />)}
    </span>
  ),
  'agent-activity': (
    <span className={styles.activity}>
      <span><Check size={15} /> Searched components</span>
      <span><CircleDashed size={15} /> Reading source</span>
    </span>
  ),
};

type Illustration = keyof typeof pictures;

export function Featured({ gallery = false }: { gallery?: boolean }) {
  const order: Illustration[] = gallery
    ? ['kibo-deck', 'prompt-input', 'magicui-animated-circular-progress-bar', 'agent-activity', 'switch', 'kibo-rating']
    : ['switch', 'kibo-deck', 'magicui-animated-circular-progress-bar'];

  return (
    <div className={styles.grid}>
      {order.map((slug) => {
        const item = catalogueEntries.find((entry) => entry.slug === slug);
        if (!item) throw new Error(`Missing featured component: ${slug}`);
        return (
          <a key={slug} className={styles.card} data-category={item.category} href={componentHref(item.publicSlug)}>
            <span className={styles.cover} aria-hidden="true">{pictures[slug]}</span>
            <span className={styles.caption}>{item.name}<ArrowUpRight size={17} /></span>
          </a>
        );
      })}
    </div>
  );
}
