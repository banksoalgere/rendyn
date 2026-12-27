// Usage adapted from beUI's pinned MIT source.
// Copyright (c) 2026 Saurabh Chauhan. See ./LICENSES.md.
'use client';

import { useState } from 'react';
import { ActionSwapButton } from '@/components/motion/action-swap';

const views = [{ id: 'preview', label: 'Preview' }, { id: 'details', label: 'Details' }];

export function ViewAction() {
  const [view, setView] = useState('preview');
  return (
    <section aria-label="Choose a view">
      <ActionSwapButton items={views} value={view} onValueChange={setView} />
      <p>Selected view: {view}</p>
    </section>
  );
}
