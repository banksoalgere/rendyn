'use client';

import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { endpoint } from '../mcp/endpoint';
import styles from './server-address.module.css';

export function ServerAddress() {
  const [status, setStatus] = useState('');
  useEffect(() => {
    if (!status) return;
    const timeout = window.setTimeout(() => setStatus(''), 2400);
    return () => window.clearTimeout(timeout);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(endpoint);
      setStatus('Copied');
    } catch {
      setStatus('Select the URL to copy it');
    }
  }

  return <div className={styles.address}>
    <code>{endpoint}</code>
    <button type="button" aria-label="Copy MCP server URL" onClick={copy}>
      {status === 'Copied' ? <Check size={15} /> : <Copy size={14} />}
    </button>
    <span role="status">{status}</span>
  </div>;
}
