'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CodeXml, Orbit, Sparkles, ZoomIn } from 'lucide-react';
import { Lens } from '../../../../preview/vendor-root/components/magicui/lens';
import { Meteors } from '../../../../preview/vendor-root/components/magicui/meteors';
import { Particles } from '../../../../preview/vendor-root/components/magicui/particles';
import type { Selection } from '../concepts/selection';
import styles from './vista.module.css';

const icons = [Orbit, Sparkles, ZoomIn];

function Magnifier() {
  const holder = useRef<HTMLDivElement>(null);
  const [point, setPoint] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!holder.current) return;
    const observer = new ResizeObserver(([{ contentRect }]) => {
      setPoint({ x: contentRect.width * .76, y: contentRect.height * .68 });
    });
    observer.observe(holder.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.magnifier} ref={holder} onPointerDown={event => {
      const rect = event.currentTarget.getBoundingClientRect();
      setPoint({ x: event.clientX - rect.left, y: event.clientY - rect.top });
    }}>
      <Lens defaultPosition={point} zoomFactor={1.85} lensSize={168} ariaLabel="Magnify the landscape">
        <div className={styles.landscape} />
      </Lens>
    </div>
  );
}

export function Scene({ effects, children }: { effects: Selection[]; children: ReactNode }) {
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reset = () => setActive(preference.matches ? null : 0);
    reset();
    preference.addEventListener('change', reset);
    return () => preference.removeEventListener('change', reset);
  }, []);

  return (
    <section className={styles.scene}>
      {active === 0 && <div className={styles.sky} aria-hidden="true"><Meteors number={14} minDuration={4} maxDuration={10} /></div>}
      {active === 1 && <Particles className={styles.fireflies} color="#ffea9f" quantity={165} size={1.6} vy={-.25} />}
      {active === 2 && <Magnifier />}
      {children}
      <div className={styles.controls}>
        <div className={styles.switcher} role="group" aria-label="Toggle a background effect">
          {effects.map(({ id, name }, index) => {
            const Icon = icons[index];
            return (
              <button key={id} aria-pressed={index === active} onClick={() => setActive(index === active ? null : index)}>
                <Icon size={17} />{name}
              </button>
            );
          })}
        </div>
        {active === null
          ? <span>Choose an effect to preview</span>
          : <a href={effects[active].href}><CodeXml size={18} /> View {effects[active].name} source</a>}
      </div>
    </section>
  );
}
