// Usage adapted from Magic UI's pinned MIT source.
// Copyright (c) Magic UI. See ./LICENSES.md.
'use client';

import { AnimatedCircularProgressBar } from '@/components/magicui/animated-circular-progress-bar';

export function ImportProgress({ completed, total }: { completed: number; total: number }) {
  const percentage = total > 0 ? Math.max(0, Math.min(100, completed / total * 100)) : 0;
  return (
    <figure aria-label="Import progress">
      <AnimatedCircularProgressBar value={percentage} min={0} max={100} gaugePrimaryColor="#2563eb" gaugeSecondaryColor="#e2e8f0" />
      <figcaption>{completed} of {total} items imported</figcaption>
    </figure>
  );
}
