// Usage adapted from Magic UI's pinned MIT source.
// Copyright (c) Magic UI. See ./LICENSES.md.
'use client';

import { IconCloud } from '@/components/magicui/icon-cloud';

const icons = ['#2563eb', '#0d9488', '#9333ea'].map((color) => (
  <svg key={color} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
    <circle cx="16" cy="16" r="12" fill={color} />
  </svg>
));

export function DecorativeIconCollection() {
  return (
    <figure>
      <div aria-hidden="true"><IconCloud icons={icons} /></div>
      <figcaption>Example icon collection. Replace the sample shapes with your supported integration logos.</figcaption>
    </figure>
  );
}
