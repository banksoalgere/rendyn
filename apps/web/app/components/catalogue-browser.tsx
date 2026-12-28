'use client';

import { useMemo, useState, type ReactNode } from 'react';
import { FileTree, FileTreeFile, FileTreeFolder } from './library/file-tree';
import { componentHref, type CatalogueComponent } from '../../lib/catalogue-search';
import { getComponentUsage, groupComponentsByUsage } from '../../lib/catalogue-usage';
import { CatalogueComponentPreview } from './catalogue-component-preview';
import { ComponentPreview } from './component-preview';
import styles from './catalogue-browser.module.css';

/** Uses the catalogue's beUI File Tree, including its arrow-key navigation. */
export function CatalogueBrowser({ components, selection, action }: {
  components: CatalogueComponent[];
  selection?: { component: CatalogueComponent; onSelect: (slug: string) => void };
  action?: (component: CatalogueComponent) => ReactNode;
}) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [expansion, setExpansion] = useState<{ selectedFolder: string; folders: string[] }>();
  const selected = selection?.component ?? components.find(component => component.publicSlug === selectedSlug) ?? components[0];
  const folders = useMemo(() => groupComponentsByUsage(components), [components]);

  if (!selected) return null;
  const selectedFolder = `usage:${getComponentUsage(selected)}`;
  const expandedFolders = expansion?.selectedFolder === selectedFolder
    ? expansion.folders : [...new Set([selectedFolder, ...(expansion?.folders ?? [])])];
  if (selection && expansion?.selectedFolder !== selectedFolder) {
    setExpansion({ selectedFolder, folders: expandedFolders });
  }
  const select = selection?.onSelect ?? setSelectedSlug;
  return (
    <div className={styles.browser}>
      <label className={styles.mobilePicker}>
        <span>Browse {components.length.toLocaleString('en-GB')} components</span>
        <select value={selected.publicSlug} onChange={event => select(event.target.value)}>
          {folders.map(([usage, entries]) => (
            <optgroup key={usage} label={usage}>
              {entries.map(component => <option key={component.publicSlug} value={component.publicSlug}>{component.displayName ?? component.name}</option>)}
            </optgroup>
          ))}
        </select>
      </label>
      <aside className={styles.sidebar} aria-label="Component files">
        <div className={styles.heading}>Components <span>{components.length.toLocaleString('en-GB')}</span></div>
        <div className={styles.files}>
          <FileTree
            key={folders.map(([usage, entries]) => `${usage}:${entries.length}`).join(',')}
            value={selected.publicSlug}
            onValueChange={value => {
              if (components.some(component => component.publicSlug === value)) select(value);
            }}
            defaultExpandedIds={[selectedFolder]}
            expandedIds={selection && expandedFolders}
            onExpandedChange={selection && ((folders) => setExpansion({ selectedFolder, folders }))}
            ariaLabel="Component library"
            classNames={{ item: styles.file, label: styles.label }}
          >
            {folders.map(([usage, entries]) => (
              <FileTreeFolder key={usage} value={`usage:${usage}`} name={`${usage} (${entries.length})`}>
                {entries.map(component => (
                  <FileTreeFile key={component.publicSlug} value={component.publicSlug} name={component.displayName ?? component.name} />
                ))}
              </FileTreeFolder>
            ))}
          </FileTree>
        </div>
        <a className={styles.attribution} href={componentHref('file-tree')} onClick={selection && ((event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          select('file-tree');
        })}>Built with Rendyn File Tree ↗</a>
      </aside>
      <section className={styles.detail} aria-label="Selected component">
        <header className={styles.toolbar}>
          <div><span>{getComponentUsage(selected)}</span><h2>{selected.displayName ?? selected.name}</h2></div>
          {selection
            ? <a href={`/app/components/${selected.publicSlug}#component-code`}>View code ↗</a>
            : action?.(selected)}
        </header>
        <div className={styles.canvas} id="preview">
          {selection
            ? <ComponentPreview key={selected.previewId} component={selected} />
            : <CatalogueComponentPreview key={selected.previewId} component={selected} />}
        </div>
        {!selection && <footer className={styles.description}>
          <p>{selected.description}</p>
          <a href={`/app/components/${selected.publicSlug}`}>Open component details →</a>
        </footer>}
      </section>
    </div>
  );
}
