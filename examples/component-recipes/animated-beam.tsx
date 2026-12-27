'use client';

import { useRef } from 'react';
import { AnimatedBeam } from '@/components/magicui/animated-beam';

export function IntegrationConnection() {
  const container = useRef<HTMLDivElement>(null);
  const source = useRef<HTMLSpanElement>(null);
  const destination = useRef<HTMLSpanElement>(null);

  return (
    <figure className="m-0">
      <div ref={container} className="relative flex h-40 items-center justify-between gap-16 p-8">
        <span ref={source} className="relative z-10 rounded-xl border bg-background p-3">Your app</span>
        <span ref={destination} className="relative z-10 rounded-xl border bg-background p-3">Search index</span>
        <div aria-hidden="true" className="motion-reduce:hidden">
          <AnimatedBeam
            containerRef={container}
            fromRef={source}
            toRef={destination}
            duration={6}
            pathColor="#94a3b8"
            gradientStartColor="#2563eb"
            gradientStopColor="#38bdf8"
          />
        </div>
      </div>
      <figcaption>Your app sends searchable content to the search index.</figcaption>
    </figure>
  );
}
