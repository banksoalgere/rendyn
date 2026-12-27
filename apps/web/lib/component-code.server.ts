import { parseCatalogComponent } from '../../../packages/catalog/src/schema';
import { findCatalogueEntry } from './catalogue';
import type { ComponentCode } from './component-code';
import { adaptComponentSource } from './component-source-compatibility';

const componentSources = import.meta.glob('../../../catalog/components/*/component.json', { import: 'default' });
const licenses = import.meta.glob('../../../catalog/source/*/LICENSE', { query: '?raw', import: 'default', eager: true });

export async function getComponentCode(slug: string): Promise<ComponentCode | null> {
  const entry = findCatalogueEntry(slug);
  if (!entry) return null;
  const loadSource = componentSources[`../../../catalog/${entry.manifestPath}`];
  if (!loadSource) throw new Error('Component source is unavailable');
  const component = parseCatalogComponent(await loadSource());
  const license: unknown = licenses[`../../../catalog/${component.source.license.textPath}`];
  if (typeof license !== 'string' || !license.trim() || component.files.length === 0) throw new Error('Incomplete component source');
  return {
    files: component.files.map(({ path, content, type }) => ({
      path,
      // Omit standalone upstream component links; retain copyright and licence notices.
      content: adaptComponentSource(component.slug, path, content).replace(/^[\t ]*\/\/[\t ]+(?:https?:\/\/)?beui\.dev\/components\/[a-z0-9/-]+[\t ]*\r?\n/gm, ''),
      type,
    })),
    install: component.install,
    license,
  };
}
