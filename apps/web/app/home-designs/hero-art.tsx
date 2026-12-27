'use client';

import { useEffect, useRef } from 'react';
import styles from '../home.module.css';
import type { HomeDesignId } from './designs';

export function HeroArt({ design }: { design: HomeDesignId }) {
  const art = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = art.current;
    const surface = canvas.current;
    if (!stage || !surface) return;

    let cancelled = false;
    let dispose: (() => void) | undefined;
    void import('./scenes').then(({ mountScene }) => {
      if (!cancelled) dispose = mountScene(stage, surface, design);
    }).catch(() => {
      // Keep the rendered poster if the WebGL scene is unavailable.
    });

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [design]);

  return (
    <div className={styles.art} ref={art} aria-hidden="true">
      <div className={styles.artGrid} />
      {/* eslint-disable-next-line @next/next/no-img-element -- The scene poster is shipped at its display size. */}
      <img className={styles.poster} src={`/homepage-scenes/${design}.webp`} alt="" width={820} height={630} />
      <canvas ref={canvas} />
    </div>
  );
}
