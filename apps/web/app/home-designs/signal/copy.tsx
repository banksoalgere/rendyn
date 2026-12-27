'use client';

import { Check, Copy as CopyIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Copy({ value, label }: { value: string; label: string }) {
  const [state, setState] = useState<'ready' | 'copied' | 'manual'>('ready');

  useEffect(() => {
    if (state !== 'copied') return;
    const timer = window.setTimeout(() => setState('ready'), 1800);
    return () => window.clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState('copied');
    } catch {
      setState('manual');
    }
  }

  if (state === 'manual') {
    return <textarea aria-label="Select and copy manually" readOnly value={value} onFocus={(event) => event.target.select()} />;
  }

  return (
    <button onClick={copy} aria-live="polite">
      {state === 'copied' ? <><Check size={16} /> Copied</> : <><CopyIcon size={16} /> {label}</>}
    </button>
  );
}
