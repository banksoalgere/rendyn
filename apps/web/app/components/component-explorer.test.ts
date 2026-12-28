import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ComponentExplorer } from './component-explorer';
import { getCatalogueFilters, type CatalogueComponent } from '../../lib/catalogue-search';

const components: CatalogueComponent[] = Array.from({ length: 30 }, (_, index) => ({
  name: `Demo ${index}`,
  publicSlug: `demo-${index}`,
  previewId: String(index + 1).padStart(3, '0'),
  category: index < 20 ? 'motion' : 'agents',
  description: `Example ${index}`,
  tags: [],
}));

function renderCatalogue(params: Record<string, string> = {}) {
  return renderToStaticMarkup(createElement(ComponentExplorer, {
    components,
    initialFilters: getCatalogueFilters(params),
    initialComponentSlug: params.component,
  }));
}

describe('initial catalogue rendering', () => {
  it('renders a library file tree and just the live preview for the selected component', () => {
    const html = renderCatalogue();

    expect(html).toContain('role="tree"');
    expect(html.match(/<iframe\b/g)).toHaveLength(1);
    expect(html).toContain('/component-preview/001?embed=1');
    expect(html).toContain('Component library');
    expect(html).not.toContain('Filter by category');
    expect(html).toContain('type="search"');
    expect(html).not.toContain('type="submit"');
    expect(html).not.toContain('role="tab"');
    expect(html).not.toContain('Example 0');
    expect(html).not.toContain('Practical React example');
    expect(html).not.toContain('Customization');
    expect(html).not.toContain('Integration notes');
    expect(html).not.toContain('Related components');
    expect(html).not.toContain('Give your agent taste');
    expect(html).not.toContain('Open component details');
    expect(html).not.toContain('rel="next"');
    expect(html).toContain('Demo 29');
    expect(html).not.toContain('Show more components');
  });

  it('filters the file tree across the entire catalogue', () => {
    const html = renderCatalogue({ category: 'agents' });

    expect(html).toContain('role="tree"');
    expect(html).toContain('/component-preview/021?embed=1');
    expect(html.match(/<iframe\b/g)).toHaveLength(1);
    expect(html).toContain('10 components');
  });

  it('renders a shared search in the initial HTML, including a result outside the featured selection', () => {
    const html = renderCatalogue({ q: 'Demo 29' });

    expect(html.match(/<iframe\b/g)).toHaveLength(1);
    expect(html).toContain('/component-preview/030?embed=1');
    expect(html).toContain('Demo 29 interactive preview');
    expect(html).toContain('value="Demo 29"');
    expect(html).not.toContain('rel="next"');
  });

  it('opens the selected live preview from a direct component link', () => {
    const html = renderCatalogue({ component: 'demo-29' });

    expect(html).toContain('/component-preview/030?embed=1');
    expect(html).toContain('Demo 29 interactive preview');
    expect(html).toContain('href="/app/components/demo-29#component-code"');
    expect(html).not.toContain('Loading component code');
  });

  it('shows the full matching file list for legacy paginated URLs', () => {
    const html = renderCatalogue({ category: 'agents', page: '2' });

    expect(html.match(/<iframe\b/g)).toHaveLength(1);
    expect(html).toContain('Demo 29');
    expect(html).toContain('Demo 20');
    expect(html).not.toContain('rel="prev"');
    expect(html).not.toContain('rel="next"');
  });

  it('provides a recovery action when no components match', () => {
    const html = renderCatalogue({ q: 'no-such-component' });

    expect(html).not.toContain('<iframe');
    expect(html).toContain('No components found');
    expect(html).toContain('Clear search and filters');
  });
});
