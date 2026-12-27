import { catalogueEntries } from '../../../lib/catalogue';
import { componentHref } from '../../../lib/catalogue-search';

export function selection(slug: string) {
  const entry = catalogueEntries.find(item => item.slug === slug);
  if (!entry) throw new Error(`Unknown component: ${slug}`);
  return { name: entry.name, id: entry.id, href: componentHref(entry.publicSlug) };
}

export type Selection = ReturnType<typeof selection>;
