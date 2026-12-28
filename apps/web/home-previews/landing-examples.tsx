'use client';

import { Box, Braces, Eye, type LucideIcon } from 'lucide-react';
import { useRef, useState, type ComponentProps, type Ref } from 'react';
import { useReducedMotion } from 'motion/react';
import { AnimatedBeam } from '../../preview/vendor-root/components/magicui/animated-beam';
import { Globe } from '../../preview/vendor-root/components/magicui/globe';
import { MorphingModal } from '../../preview/vendor-root/components/motion/morphing-modal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../preview/vendor-root/components/motion/tabs';
import { BrandMark } from '../app/components/brand-mark';

const tabExamples = [
  ['preview', 'Preview', 'Explore the live component.'],
  ['source', 'Source', 'Open the React source.'],
  ['setup', 'Setup', 'Install the dependencies.'],
] as const;

export function LandingTabs() {
  return (
    <Tabs defaultValue="preview" variant="segment">
      <TabsList>
        {tabExamples.map(([id, label]) => <TabsTrigger key={id} value={id}>{label}</TabsTrigger>)}
      </TabsList>
      {tabExamples.map(([id, , description]) => (
        <TabsContent key={id} value={id} className="text-center text-sm text-muted-foreground">{description}</TabsContent>
      ))}
    </Tabs>
  );
}

function BeamNode({ label, icon: Icon, anchor }: { label: string; icon: LucideIcon; anchor: Ref<HTMLDivElement> }) {
  return (
    <div ref={anchor} className="z-10 grid size-10 place-items-center rounded-xl border border-border bg-card shadow-sm" role="img" aria-label={label}>
      <Icon className="size-4" aria-hidden="true" />
    </div>
  );
}

export function LandingBeam() {
  const frame = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const source = useRef<HTMLDivElement>(null);
  const packageInfo = useRef<HTMLDivElement>(null);
  const agent = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const repeat = reducedMotion ? 0 : Infinity;

  return (
    <div className="relative flex h-[166px] w-full max-w-[330px] items-center justify-between px-8" ref={frame}>
      <div className="flex flex-col gap-2">
        <BeamNode label="Live preview" icon={Eye} anchor={preview} />
        <BeamNode label="React source" icon={Braces} anchor={source} />
        <BeamNode label="Dependencies" icon={Box} anchor={packageInfo} />
      </div>
      <div ref={agent} className="z-10 grid size-14 place-items-center rounded-2xl border border-border bg-card shadow-md" role="img" aria-label="Rendyn">
        <BrandMark className="size-7" />
      </div>
      <AnimatedBeam containerRef={frame} fromRef={preview} toRef={agent} curvature={-31} duration={3} repeat={repeat} pathOpacity={0.35} />
      <AnimatedBeam containerRef={frame} fromRef={source} toRef={agent} duration={3} repeat={repeat} pathOpacity={0.35} />
      <AnimatedBeam containerRef={frame} fromRef={packageInfo} toRef={agent} curvature={31} duration={3} repeat={repeat} pathOpacity={0.35} />
    </div>
  );
}

const globeConfig: NonNullable<ComponentProps<typeof Globe>['config']> = {
  width: 480,
  height: 480,
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.3,
  dark: 1,
  diffuse: 1.3,
  mapSamples: 14000,
  mapBrightness: 5,
  baseColor: [0.23, 0.33, 0.93],
  markerColor: [1, 0.58, 0.08],
  glowColor: [0.6, 0.75, 1],
  markers: [
    { location: [35.7, 139.7], size: 0.07 },
    { location: [51.5, -0.1], size: 0.08 },
    { location: [-23.6, -46.6], size: 0.08 },
    { location: [40.7, -74], size: 0.08 },
    { location: [-33.9, 151.2], size: 0.07 },
  ],
  onRender: () => {},
};

export function LandingGlobe() {
  return (
    <div className="relative" style={{ width: 'min(240px, 78vw, 80vh)', aspectRatio: 1 }}>
      <Globe config={globeConfig} />
    </div>
  );
}

export function LandingModal() {
  const [view, setView] = useState<'details' | 'dependencies' | null>(null);

  return (
    <>
      <button type="button" className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium shadow-sm" onClick={() => setView('details')}>
        Open component details
      </button>
      <MorphingModal ariaLabel={view === 'dependencies' ? 'Dependencies' : 'Component details'} viewId={view} onClose={() => setView(null)} placement="center">
        <div className="flex flex-col gap-2">
          <h2 className="text-base font-semibold">{view === 'details' ? 'Component details' : 'Dependencies'}</h2>
          {view === 'dependencies' && <p className="text-sm text-muted-foreground">React and Motion</p>}
          <button type="button" className="text-left text-sm underline" onClick={() => setView(view === 'details' ? 'dependencies' : 'details')}>
            {view === 'details' ? 'View dependencies' : 'Back to details'}
          </button>
          <button type="button" className="text-left text-sm underline" onClick={() => setView(null)}>Close</button>
        </div>
      </MorphingModal>
    </>
  );
}
