// Adapt a known pinned-source API mismatch at delivery/build time. The imported
// catalogue, hashes and MIT notices remain intact and independently verifiable.
export function adaptComponentSource(slug: string, path: string, content: string): string {
  if (slug !== 'kibo-editor' || path !== 'components/kibo-ui/editor/index.tsx') return content;
  const oldCallback = 'items: async ({ editor, query }) => {';
  const oldCall = 'defaultSlashSuggestions({ editor, query })';
  const newCallback = 'items: async ({ editor, query, signal }) => {';
  const newCall = 'defaultSlashSuggestions({ editor, query, signal })';
  if (content.includes(oldCallback) && content.includes(oldCall)) {
    return content.replace(oldCallback, newCallback).replace(oldCall, newCall);
  }
  if (content.includes(newCallback) && content.includes(newCall)) return content;
  throw new Error('Pinned editor suggestion adapter changed; review its compatibility before delivery');
}
