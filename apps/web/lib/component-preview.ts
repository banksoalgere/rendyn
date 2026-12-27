import type { CatalogueEntry } from './catalogue';

export interface ComponentPreviewData {
  name: string;
  displayName?: string;
  publicSlug: string;
  previewId: string;
}

export function getComponentPreview(component: CatalogueEntry): ComponentPreviewData {
  return {
    name: component.name,
    displayName: component.displayName,
    publicSlug: component.publicSlug,
    previewId: component.previewId,
  };
}
