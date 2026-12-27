import { describe, expect, it } from 'vitest';
import { catalogueEntries } from './catalogue';
import { componentEditorial } from './component-editorial';
import generated from './component-editorial-catalogue.json';
import { readFileSync } from 'node:fs';

describe('component integration guidance', () => {
  it('provides a complete attributed guide for every public component without stale entries', () => {
    expect(Object.keys(componentEditorial).sort()).toEqual(catalogueEntries.map((component) => component.slug).sort());
    for (const entry of Object.values(componentEditorial)) {
      expect(entry.intro.trim()).not.toBe('');
      expect(entry.useCase.trim()).not.toBe('');
      expect(entry.setup.trim()).not.toBe('');
      expect(entry.example.code).toMatch(/export (function|const|default|async)/);
      expect(entry.example.explanation.trim()).not.toBe('');
      expect(entry.considerations.length).toBeGreaterThan(0);
      expect(entry.controls.length).toBeGreaterThan(0);
      expect(new URL(entry.source.url).protocol).toBe('https:');
    }
  });

  it('publishes the same catalogue example files that the recipe verifier checks', () => {
    for (const [slug, entry] of Object.entries(generated)) {
      const example = readFileSync(new URL(`../../../examples/component-recipes/catalogue/${slug}.tsx`, import.meta.url), 'utf8');
      expect(entry.example.code).toBe(example);
      expect(entry.example.attribution).toContain('MIT');
    }
  });
});
