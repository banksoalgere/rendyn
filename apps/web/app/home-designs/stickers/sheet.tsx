'use client';

import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Shuffle, X } from 'lucide-react';
import type { Selection } from '../concepts/selection';
import { Copy } from '../signal/copy';
import { decals } from './art';
import styles from './stickers.module.css';

interface SheetProps {
  pieces: Selection[];
  total: number;
  connect: string;
}

export function Sheet({ pieces, total, connect }: SheetProps) {
  const [picked, setPicked] = useState([0, 5]);
  const dialog = useRef<HTMLDialogElement>(null);
  const chosen = picked.map(index => pieces[index]);
  const prompt = `Use Rendyn to find ${chosen.map(item => item.id).join(', ')}. Show me a preview of each component, its dependencies and the setup steps for my React project.`;

  function toggle(index: number) {
    setPicked(current => current.includes(index) ? current.filter(i => i !== index) : [...current, index]);
  }

  return (
    <section className={styles.sheet}>
      <div className={styles.stage}>
        <div className={styles.copy}>
          <h1>Pick <em>&amp;</em> mix.</h1>
          <p>Pick the React components you like. Turn your stickers into a prompt for your coding agent.</p>
        </div>
        <div className={styles.pieces} role="group" aria-label="Pick components">
          {pieces.map(({ name, id }, index) => {
            const Art = decals[index];
            return (
              <button key={id} title={name} aria-label={name} aria-pressed={picked.includes(index)}
                onClick={() => toggle(index)} className={styles.piece}>
                <Art />
                {picked.includes(index) && <span><Check size={18} strokeWidth={3} /></span>}
              </button>
            );
          })}
        </div>
        <div className={styles.actions}>
          {chosen.length
            ? <button onClick={() => dialog.current?.showModal()}>View prompt ({chosen.length}) <ArrowRight size={19} /></button>
            : <button onClick={() => setPicked([1, 2, 3])}>Try a mix <Shuffle size={18} /></button>}
          <a href="/components">Browse all {total} <ArrowUpRight size={18} /></a>
        </div>
      </div>
      <dialog className={styles.dialog} ref={dialog} aria-labelledby="prompt-heading">
        <div className={styles.title}>
          <h2 id="prompt-heading">Your mix</h2>
          <button aria-label="Close prompt" onClick={() => dialog.current?.close()}><X size={21} /></button>
        </div>
        <div className={styles.links}>
          {chosen.map(piece => <a key={piece.id} href={piece.href}>{piece.name} <ArrowUpRight size={15} /></a>)}
        </div>
        <p>{prompt}</p>
        <div className={styles.actions}>
          <Copy key={prompt} label="Copy prompt" value={prompt} />
          <a href={connect}>Connect to MCP <ArrowUpRight size={17} /></a>
        </div>
      </dialog>
    </section>
  );
}
