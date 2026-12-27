import { describe, expect, it } from 'vitest';
import { catalogueEntries, findCatalogueEntry, getRelatedCatalogueEntries } from './catalogue';

describe('public component catalogue', () => {
  it('creates one unique, source-neutral page slug per component', () => {
    const slugs = catalogueEntries.map((component) => component.publicSlug);

    expect(slugs).toHaveLength(189);
    expect(new Set(slugs).size).toBe(189);
    expect(slugs.every((slug) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))).toBe(true);
    expect(slugs.some((slug) => /^(beui|kibo|magicui)-/.test(slug))).toBe(false);
  });

  it('labels variants by source without changing their public URLs', () => {
    const variants = catalogueEntries.filter(entry => entry.publicSlug.startsWith('marquee'));
    expect(variants.map(entry => entry.displayName)).toEqual(['Marquee · beUI', 'Marquee · Magic UI', 'Marquee · Kibo UI']);
    expect(new Set(catalogueEntries.map(entry => entry.displayName)).size).toBe(catalogueEntries.length);
  });

  it('provides crawlable pages for representative catalogue entries', () => {
    expect(findCatalogueEntry('approval-card')?.name).toBe('Approval Card');
    expect(findCatalogueEntry('kanban')?.name).toBe('Kanban');
    expect(findCatalogueEntry('animated-beam')?.name).toBe('Animated Beam');
  });

  it('returns related components without returning the current component', () => {
    const component = findCatalogueEntry('approval-card');
    expect(component).toBeDefined();

    const related = getRelatedCatalogueEntries(component!);
    expect(related).toHaveLength(4);
    expect(related.every((candidate) => candidate.publicSlug !== component!.publicSlug)).toBe(true);
  });
});
