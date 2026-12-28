'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  catalogueHref, createCatalogueSearchIndex, getCatalogueFilters,
  searchCatalogue, MAX_SEARCH_LENGTH, type CatalogueComponent, type CatalogueFilters,
} from '../../lib/catalogue-search';
import { trackSearch } from '../../lib/analytics';
import { Sticker } from './play-date-stickers';
import { CatalogueBrowser } from './catalogue-browser';
import styles from './components.module.css';

interface ComponentExplorerProps {
  components: CatalogueComponent[];
  initialFilters: CatalogueFilters;
  initialComponentSlug?: string;
}

export function ComponentExplorer({
  components, initialFilters, initialComponentSlug,
}: ComponentExplorerProps) {
  const [filters, setFilters] = useState(initialFilters);
  const [selectedSlug, setSelectedSlug] = useState(initialComponentSlug);
  const explorerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchIndex = useMemo(() => createCatalogueSearchIndex(components), [components]);
  const matches = useMemo(() => searchCatalogue(searchIndex, filters.query, filters.category), [searchIndex, filters]);
  const selected = matches.find((component) => component.publicSlug === selectedSlug) ?? matches[0];
  const results = {
    total: matches.length,
    otherCategoryMatches: matches.length === 0 && filters.category !== 'all'
      ? searchCatalogue(searchIndex, filters.query, 'all').length : 0,
  };
  const isFiltered = Boolean(filters.query.trim()) || filters.category !== 'all';
  function updateFilters(query: string, category: CatalogueFilters['category']) {
    const explorer = explorerRef.current;
    if (explorer && explorer.getBoundingClientRect().top < 0) {
      explorer.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    const next = { query: query.slice(0, MAX_SEARCH_LENGTH), category, page: 1 };
    const keepSelection = selectedSlug && searchCatalogue(searchIndex, next.query, next.category)
      .some((component) => component.publicSlug === selectedSlug);
    const nextSlug = keepSelection ? selectedSlug : undefined;
    setFilters(next);
    setSelectedSlug(nextSlug);
    window.history.replaceState(window.history.state, '', catalogueHref(next, nextSlug));
  }

  function selectComponent(slug: string) {
    if (selected?.publicSlug === slug) return;
    const nextFilters = matches.some((component) => component.publicSlug === slug)
      ? filters : { query: '', category: 'all' as const, page: 1 };
    setSelectedSlug(slug);
    setFilters(nextFilters);
    window.history.pushState(window.history.state, '', catalogueHref({ ...nextFilters, page: 1 }, slug));
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    const restoreFilters = () => {
      const parameters = new URLSearchParams(window.location.search);
      setFilters(getCatalogueFilters(Object.fromEntries(parameters)));
      setSelectedSlug(parameters.get('component') ?? undefined);
    };
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('popstate', restoreFilters);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('popstate', restoreFilters);
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => trackSearch(filters.query, filters.category, results.total), 600);
    return () => window.clearTimeout(timer);
  }, [filters.query, filters.category, results.total]);

  return (
    <section className={styles.explorer} aria-label="Interactive component catalogue" ref={explorerRef}>
      <div className={styles.controlBar}>
        <h1 className={styles.libraryTitle}><Sticker name="cursor" />Component library</h1>
        <form action="/components" method="get" role="search" className={styles.search} onSubmit={(event) => event.preventDefault()}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
          <label className={styles.visuallyHidden} htmlFor="component-search">Search components</label>
          <input
            id="component-search"
            name="q"
            maxLength={MAX_SEARCH_LENGTH}
            onChange={(event) => updateFilters(event.target.value, filters.category)}
            placeholder="What are you building?"
            ref={searchInputRef}
            type="search"
            autoComplete="off"
            spellCheck={false}
            aria-controls="component-results"
            value={filters.query}
          />
          {filters.category !== 'all' && <input name="category" type="hidden" value={filters.category} />}
          <kbd aria-hidden="true">⌘ K</kbd>
        </form>
      </div>

      <div className={styles.results} id="component-results">
        <div className={styles.resultsHeading}>
          <div>
            <p role="status" aria-live="polite">{results.total} {results.total === 1 ? 'component' : 'components'}</p>
          </div>
          {isFiltered && <button className={styles.reset} data-analytics-action="clear-search" onClick={() => updateFilters('', 'all')} type="button">Reset filters</button>}
        </div>

        {selected && <CatalogueBrowser components={matches} selection={{
          component: selected,
          onSelect: selectComponent,
        }} />}

        {results.total === 0 && (
          <div className={styles.emptyState}>
            <h3>No components found</h3>
            <p>{results.otherCategoryMatches
              ? `${results.otherCategoryMatches} ${results.otherCategoryMatches === 1 ? 'match is' : 'matches are'} available in other categories.`
              : 'Try a component name or a single interaction, such as “approval before an agent acts”. Some patterns are not in the collection yet.'}</p>
            {results.otherCategoryMatches > 0
              ? <button onClick={() => updateFilters(filters.query, 'all')} type="button">Search all categories</button>
              : <button data-analytics-action="clear-search" onClick={() => updateFilters('', 'all')} type="button">Clear search and filters</button>}
          </div>
        )}
      </div>
    </section>
  );
}
