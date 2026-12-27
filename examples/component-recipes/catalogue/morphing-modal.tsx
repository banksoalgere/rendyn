// Usage adapted from beUI's pinned MIT source.
// Copyright (c) 2026 Saurabh Chauhan. See ./LICENSES.md.
'use client';

import { useState } from 'react';
import { MorphingModal } from '@/components/motion/morphing-modal';

export function ProjectDetails() {
  const [view, setView] = useState<'summary' | 'notes' | null>(null);
  return (
    <section>
      <button type="button" onClick={() => setView('summary')}>Open project details</button>
      <MorphingModal viewId={view} onClose={() => setView(null)} placement="center">
        <div aria-labelledby="project-detail-heading" className="p-6">
          <h2 id="project-detail-heading">{view === 'notes' ? 'Project notes' : 'Project summary'}</h2>
          <p>{view === 'notes' ? 'Review the draft before publishing.' : 'A small workspace for the product launch.'}</p>
          <button type="button" onClick={() => setView(view === 'notes' ? 'summary' : 'notes')}>
            {view === 'notes' ? 'Show summary' : 'Show notes'}
          </button>
          <button type="button" onClick={() => setView(null)}>Close details</button>
        </div>
      </MorphingModal>
    </section>
  );
}
