import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { adaptComponentSource } from './component-source-compatibility';

describe('pinned editor source compatibility', () => {
  const path = 'components/kibo-ui/editor/index.tsx';
  const source = readFileSync(new URL('../../../catalog/components/kibo-editor/source/components/kibo-ui/editor/index.tsx', import.meta.url), 'utf8');

  it('forwards the actual suggestion cancellation signal and retains the surrounding source', () => {
    const adapted = adaptComponentSource('kibo-editor', path, source);
    expect(adapted).toContain('items: async ({ editor, query, signal }) => {');
    expect(adapted).toContain('defaultSlashSuggestions({ editor, query, signal })');
    expect(adapted.replace('items: async ({ editor, query, signal }) => {', 'items: async ({ editor, query }) => {')
      .replace('defaultSlashSuggestions({ editor, query, signal })', 'defaultSlashSuggestions({ editor, query })')).toBe(source);
    expect(adaptComponentSource('kibo-editor', path, adapted)).toBe(adapted);
  });

  it('leaves unrelated source untouched and requires review when the pinned adapter changes', () => {
    expect(adaptComponentSource('kibo-rating', path, source)).toBe(source);
    expect(() => adaptComponentSource('kibo-editor', path, 'changed implementation')).toThrow('review its compatibility');
  });
});
