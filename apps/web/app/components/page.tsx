import '../globals.css';
import { componentMetadata, pageMetadata, siteOrigin } from '../../lib/seo';
import type { Metadata } from 'next';
import { catalogueEntries, findCatalogueEntry } from '../../lib/catalogue';
import { getComponentPreview } from '../../lib/component-preview';
import { getComponentDetails } from '../../lib/component-details';
import { componentEditorialUpdatedAt } from '../../lib/component-editorial';
import { catalogueHref, componentHref, createCatalogueSearchIndex, getCatalogueFilters, getCataloguePage, searchCatalogue, type CatalogueComponent } from '../../lib/catalogue-search';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import { ComponentExplorer } from './component-explorer';
import styles from './components.module.css';

const featuredComponents = [
  'magicui-animated-beam',
  'kibo-kanban',
  'approval-card',
  'magicui-bento-grid',
  'wallet-card',
  'morphing-modal',
  'kibo-gantt',
  'magicui-terminal',
  'kibo-editor',
];

const catalogueComponents: CatalogueComponent[] = [...catalogueEntries].sort((left, right) => {
  const leftPriority = featuredComponents.indexOf(left.slug);
  const rightPriority = featuredComponents.indexOf(right.slug);
  if (leftPriority >= 0 || rightPriority >= 0) {
    if (leftPriority < 0) return 1;
    if (rightPriority < 0) return -1;
    return leftPriority - rightPriority;
  }
  return left.name.localeCompare(right.name);
}).map((component) => ({
  category: component.category,
  description: component.description,
  ...getComponentPreview(component),
  tags: component.metadata.tags,
  family: component.metadata.family,
  aliases: component.metadata.aliases,
}));

const searchIndex = createCatalogueSearchIndex(catalogueComponents);

interface ComponentsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ComponentsPage({ searchParams }: ComponentsPageProps) {
  const parameters = await searchParams;
  const filters = getCatalogueFilters(parameters);
  const requested = typeof parameters.component === 'string' ? findCatalogueEntry(parameters.component) : undefined;
  const matches = searchCatalogue(searchIndex, filters.query, filters.category);
  const selectedSlug = matches.some((entry) => entry.publicSlug === requested?.publicSlug) ? requested?.publicSlug : undefined;
  const selected = selectedSlug ? requested : undefined;
  const details = selected && getComponentDetails(selected);
  const results = getCataloguePage(searchIndex, filters);
  const pageUrl = `${siteOrigin}${catalogueHref({ ...filters, page: results.page })}`;
  const componentUrl = selectedSlug && `${siteOrigin}${componentHref(selectedSlug)}`;
  const structuredData = componentUrl && selected && details ? {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${componentUrl}#article`,
    headline: details.editorial?.title.replace(' | Rendyn', '') ?? `${details.name} React component`,
    description: details.editorial?.description ?? details.description,
    datePublished: selected.publishedAt,
    dateModified: details.editorial ? (details.editorial.updatedAt ?? componentEditorialUpdatedAt) : selected.updatedAt,
    inLanguage: 'en-GB',
    license: 'https://opensource.org/license/mit',
    mainEntityOfPage: componentUrl,
    isPartOf: { '@id': `${siteOrigin}/components#catalogue` },
  } : {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${pageUrl}#catalogue`,
    name: 'Rendyn React UI component library',
    url: pageUrl,
    isPartOf: { '@id': `${siteOrigin}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: results.components.length,
      itemListElement: results.components.map((component, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: component.name,
        url: `${siteOrigin}${componentHref(component.publicSlug)}`,
      })),
    },
  };

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <div className={styles.headerShell}><SiteHeader activeSection="catalogue" /></div>
      <main>
        <ComponentExplorer
          components={catalogueComponents}
          initialFilters={filters}
          initialComponentSlug={selectedSlug}
        />
      </main>
      <SiteFooter />
    </div>
  );
}

export async function generateMetadata({ searchParams }: ComponentsPageProps): Promise<Metadata> {
  const parameters = await searchParams;
  const filters = getCatalogueFilters(parameters);
  const selected = typeof parameters.component === 'string' ? findCatalogueEntry(parameters.component) : undefined;
  if (selected && searchCatalogue(searchIndex, filters.query, filters.category).some((entry) => entry.publicSlug === selected.publicSlug)) {
    return componentMetadata(selected);
  }
  const { page } = getCataloguePage(searchIndex, filters);
  const isFiltered = Boolean(filters.query) || filters.category !== 'all';
  const title = isFiltered ? 'React Component Search | Rendyn'
    : page > 1 ? `React UI Components – Page ${page} | Rendyn`
      : 'React UI Components & Live Previews | Rendyn';
  const metadata = pageMetadata(
    title,
    'Find React UI components with live previews, TypeScript and Tailwind CSS. Search buttons, navigation, AI chat and product blocks, then get the source.',
    isFiltered ? '/components' : catalogueHref({ ...filters, page }),
  );
  if (isFiltered) metadata.robots = { index: false, follow: true };
  return metadata;
}
