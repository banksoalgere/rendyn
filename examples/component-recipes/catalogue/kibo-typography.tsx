// Usage adapted from Kibo UI's pinned MIT source.
// Copyright (c) 2023 — Present shadcnblocks. See ./LICENSES.md.
'use client';

import '@/components/kibo-ui/typography/styles.css';

export function ProjectNotes() {
  return (
    <article className="typography">
      <h2>Project notes</h2>
      <p>Keep the scope small enough to review one complete interaction.</p>
      <h3>Before sharing</h3>
      <ul><li>Check the loading and error states.</li><li>Try the keyboard and a narrow viewport.</li></ul>
      <p>Continue with the <a href="/projects">project list</a>.</p>
    </article>
  );
}
