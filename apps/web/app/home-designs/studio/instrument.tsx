'use client';

import { Activity, AudioWaveform, ChartNoAxesColumn, Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { BrandMark } from '../../components/brand-mark';
import styles from './instrument.module.css';

const waves = [
  { name: 'Wave', icon: AudioWaveform, height: (x: number) => .07 + .88 * Math.sin(x) ** 2 * (.68 + .32 * Math.cos(x * 5)) },
  { name: 'Pulse', icon: Activity, height: (x: number) => .07 + .9 * Math.cos(2 * x) ** 16 },
  { name: 'Steps', icon: ChartNoAxesColumn, height: (x: number) => .12 + .15 * Math.floor((x * 6 / Math.PI) % 6) },
];

export function Instrument() {
  const [mode, setMode] = useState(0);
  const [speed, setSpeed] = useState(65);
  const [playing, setPlaying] = useState<boolean>();
  const wave = waves[mode];

  return (
    <div className={styles.scene}>
      <div className={styles.instrument} role="group" aria-label="Interactive motion controller">
        <div className={styles.label}>
          <BrandMark className={styles.mark} /> Rendyn
          <span>R–01</span>
          <div className={styles.speaker} />
        </div>
        <div className={styles.controls}>
          <div className={styles.screen} aria-hidden="true" data-playing={playing}>
            <div className={styles.readout}>
              <span>0{mode + 1} / {wave.name}</span><span>{speed}%</span>
            </div>
            <div key={mode} className={styles.wave} style={{ animationDuration: `${320 / speed}s` }}>
              {Array.from({ length: 112 }, (_, i) => (
                <i key={i} style={{ height: `${Math.round(100 * wave.height(i % 56 * Math.PI / 28))}%` }} />
              ))}
            </div>
          </div>
          <label className={styles.dial} title="Drag left or right to change speed">
            {Array.from({ length: 31 }, (_, index) => (
              <i key={index} style={{ transform: `rotate(${index * 9 - 135}deg)` }} />
            ))}
            <span className={styles.knob} style={{ transform: `rotate(${speed * 2.7 - 135}deg)` }} />
            <input type="range" aria-label="Wave speed" aria-valuetext={`${speed}%`} min={1} max={100} value={speed} onChange={(event) => setSpeed(event.target.valueAsNumber)} />
            <span className={styles.speed}>Speed</span>
          </label>
          <div className={styles.keys} role="group" aria-label="Waveform">
            {waves.map(({ name, icon: Icon }, i) => (
              <button key={name} aria-label={name} title={name} aria-pressed={mode === i} onClick={() => setMode(i)}><Icon /></button>
            ))}
          </div>
          <button className={styles.play} aria-label="Play or pause waveform"
            onClick={() => setPlaying(!(playing ?? !window.matchMedia('(prefers-reduced-motion: reduce)').matches))}>
            <Play fill="currentColor" /><Pause fill="currentColor" />
          </button>
        </div>
      </div>
    </div>
  );
}
