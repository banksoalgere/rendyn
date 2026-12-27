'use client';

import { useState } from 'react';
import { AudioLines, Layers, Mic, Music, PanelsTopLeft, Volume1, Volume2, Waves } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '../../../../preview/vendor-root/components/motion/tabs';
import { Switch } from '../../../../preview/vendor-root/components/motion/switch';
import styles from './blueprint.module.css';

const channels = [
  { name: 'Music', icon: Music, level: 65, boost: true },
  { name: 'Voice', icon: Mic, level: 40, boost: false },
  { name: 'Effects', icon: Waves, level: 80, boost: false },
];

export function Model() {
  const [assembled, setAssembled] = useState(false);
  const [settings, setSettings] = useState(channels);
  const [channel, setChannel] = useState(channels[0].name);
  const selected = settings.find(c => c.name === channel)!;

  function update(patch: Partial<Pick<typeof selected, 'level' | 'boost'>>) {
    setSettings(current => current.map(c => c.name === channel ? { ...c, ...patch } : c));
  }

  return (
    <div className={styles.model} data-assembled={assembled}>
      <div className={styles.drawing}>
        <svg viewBox="0 0 600 520" fill="none" stroke="currentColor" aria-hidden="true" className={styles.guides}>
          <path strokeDasharray="4 5" d="M76 127V425M450 7V289M524 70V380M150 208V510" />
          <path d="M58 109 428 0M27 115l49-14M40 107l19 10M554 81v286M547 80h14m-14 279h14M542 80h32m-32 279h32" />
          <path d="M19 24h18m-9-9v18M563 24h18m-9-9v18M19 490h18m-9-9v18M563 490h18m-9-9v18" />
          <g stroke="none" fill="currentColor" fontSize="12" textAnchor="middle">
            <text transform="translate(223 49) rotate(-16.5)">70% WIDTH</text>
            <text transform="translate(574 220) rotate(90)">3 LAYERS</text>
          </g>
        </svg>
        <div className={styles.layer}>
          <Tabs value={channel} onValueChange={setChannel} variant="segment">
            <TabsList className={styles.tabs}>
              {channels.map(({ name, icon: Icon }) => (
                <TabsTrigger value={name} key={name} indicatorClassName={styles.current}>
                  <Icon />{name}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
        <div className={styles.layer}>
          <div className={styles.level}>
            <Volume1 />
            <label>
              <input aria-label={`${channel} level`} type="range" step="5" value={selected.level}
                onChange={event => update({ level: event.target.valueAsNumber })} />
              <span style={{ width: `${selected.level}%` }} />
            </label>
            <Volume2 />
          </div>
        </div>
        <div className={styles.layer}>
          <div className={styles.boost}>
            <AudioLines /> Bass boost
            <Switch ariaLabel="Bass boost" checked={selected.boost} onCheckedChange={boost => update({ boost })} />
          </div>
        </div>
      </div>
      <button className={styles.assemble} onClick={() => setAssembled(!assembled)}>
        {assembled ? <><Layers size={17} /> Separate layers</> : <><PanelsTopLeft size={17} /> Assemble panel</>}
      </button>
    </div>
  );
}
