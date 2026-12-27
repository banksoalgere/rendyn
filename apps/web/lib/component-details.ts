import { catalogueEntries, getRelatedCatalogueEntries, type CatalogueEntry } from './catalogue';
import { getComponentEditorial } from './component-editorial';

export function getComponentDetails(component: CatalogueEntry) {
  const editorial = getComponentEditorial(component.slug);
  const suggested = (editorial?.relatedSlugs ?? []).flatMap((slug) => {
    const entry = catalogueEntries.find((candidate) => candidate.slug === slug);
    return entry ? [entry] : [];
  });
  const related = [...new Set([...suggested, ...getRelatedCatalogueEntries(component)])].slice(0, 4);

  return {
    name: editorial?.displayName ?? component.name,
    description: editorial?.intro ?? (component.slug === 'kibo-stories'
      ? 'A swipeable carousel for images and video, with author details, overlays, and touch navigation.'
      : component.description),
    editorial: editorial ?? null,
    dependencies: component.dependencies,
    related: related.map((entry) => {
      const relatedEditorial = getComponentEditorial(entry.slug);
      return {
        slug: entry.publicSlug,
        name: relatedEditorial?.displayName ?? entry.name,
        category: entry.categoryLabel,
        description: relatedEditorial?.intro ?? entry.description,
      };
    }),
  };
}

export type ComponentDetails = ReturnType<typeof getComponentDetails>;
