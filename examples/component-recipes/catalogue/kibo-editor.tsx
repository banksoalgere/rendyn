// Usage adapted from Kibo UI's pinned MIT source.
// Copyright (c) 2023 — Present shadcnblocks. See ./LICENSES.md.
'use client';

import type { JSONContent } from '@tiptap/core';
import { EditorProvider } from '@/components/kibo-ui/editor';

export function ArticleDraft({ content, onDraftChange }: {
  content: JSONContent;
  onDraftChange: (document: JSONContent) => void;
}) {
  return (
    <EditorProvider
      content={content}
      placeholder="Write the project notes…"
      onUpdate={({ editor }) => onDraftChange(editor.getJSON())}
    />
  );
}
