// Usage adapted from beUI's pinned MIT source.
// Copyright (c) 2026 Saurabh Chauhan. See ./LICENSES.md.
'use client';

import { FileDiff, type FileDiffLine } from '@/components/agents/file-diff';

const lines: FileDiffLine[] = [
  { id: 'old-label', type: 'removed', oldLine: 12, content: '<button>Continue</button>' },
  { id: 'new-label', type: 'added', newLine: 12, content: '<button>Save draft</button>' },
];

export function ProposedLabelChange() {
  return <FileDiff file="button.tsx" lines={lines} status="complete" defaultOpen copyText={'<button>Save draft</button>'} />;
}
