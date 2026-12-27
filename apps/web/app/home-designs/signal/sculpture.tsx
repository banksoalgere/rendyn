'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import styles from './signal.module.css';

const { cos, sin, PI } = Math;
const tau = PI * 2;
const forms = [
  { name: 'Cinquefoil', turns: 2, lobes: 5, twist: 4, tilt: .26, angle: -.76, radius: .53 },
  { name: 'Trefoil', turns: 2, lobes: 3, twist: 3, tilt: .54, angle: -.43, radius: .67 },
  { name: 'Halo', turns: 1, lobes: 4, twist: 3, tilt: .7, angle: .83, radius: .84 },
];

// Project a family of filaments wound around a torus knot. Closely spaced
// lines add light to each other along folds and near the outer silhouette.
function draw(canvas: HTMLCanvasElement, form: typeof forms[number]) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const size = canvas.width;
  const unit = size / 8.5;
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(size / 2, size / 2);
  const spectrum = ctx.createLinearGradient(-unit * 2, -unit * 3, unit * 2.5, unit * 3);
  spectrum.addColorStop(0, '#be86ff');
  spectrum.addColorStop(.28, '#551eff');
  spectrum.addColorStop(.57, '#1360ff');
  spectrum.addColorStop(.82, '#19eeff');
  spectrum.addColorStop(1, '#2d48ff');
  ctx.strokeStyle = spectrum;
  ctx.globalCompositeOperation = 'lighter';
  ctx.rotate(form.angle);
  const steps = 480;
  const path = Array.from({ length: steps + 1 }, (_, i) => {
    const t = tau * i / steps;
    return {
      r: 2 + .89 * cos(t * form.lobes),
      z: 1.24 * sin(t * form.lobes),
      x: cos(t * form.turns),
      y: sin(t * form.turns),
      twist: t * form.twist + .7 * sin(t * form.lobes),
    };
  });

  const strands = 360;
  for (let i = 0; i < strands; i++) {
    const a = tau * i / strands;
    const wire = i % 6 === 0;
    const radius = form.radius * (1 + .1 * cos(7 * a));
    ctx.beginPath();
    ctx.lineWidth = unit * (wire ? .009 : .005);
    ctx.globalAlpha = wire ? .57 : .24;
    for (const p of path) {
      const r = p.r + radius * cos(a + p.twist);
      const z = p.z + radius * sin(a + p.twist);
      const y = r * p.y * cos(form.tilt) - z * sin(form.tilt);
      const scale = unit * (1 + .07 * (r * p.y * sin(form.tilt) + z * cos(form.tilt)));
      ctx.lineTo(r * p.x * scale, y * scale);
    }
    ctx.stroke();
  }
  ctx.restore();
}

export function Sculpture() {
  const [index, setIndex] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvas.current) draw(canvas.current, forms[index]);
  }, [index]);

  return (
    <div className={styles.sculpture} role="group" aria-label="Generative artwork">
      <canvas ref={canvas} width={1320} height={1320} aria-hidden="true" />
      <div className={styles.controls}>
        <button aria-label="Previous artwork" onClick={() => setIndex((index + forms.length - 1) % forms.length)}><ChevronLeft size={17} /></button>
        <span aria-live="polite">0{index + 1} / {forms[index].name}</span>
        <button aria-label="Next artwork" onClick={() => setIndex((index + 1) % forms.length)}><ChevronRight size={17} /></button>
      </div>
    </div>
  );
}
