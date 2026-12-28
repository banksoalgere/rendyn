/// <reference types="vite/client" />
'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import type { ComponentPreviewData } from '../../lib/component-preview';
import { isPreviewReadyMessage, PREVIEW_READY_REQUEST } from '../../lib/preview-ready';
import styles from './component-preview.module.css';

const homePreviewIds = new Set(['cylinder-carousel', 'shader-background', 'expandable-control', 'magicui-animated-beam', 'magicui-globe', 'morphing-modal', 'tabs']);
// Vite embeds the reviewed shell in the bundle. A checkout without generated
// styles uses the normal isolated preview route until the next dev/build run.
const shell: unknown = import.meta.glob('../../home-previews/document.generated.html', {
  query: '?raw', import: 'default', eager: true,
})['../../home-previews/document.generated.html'];
const previewDocument = typeof shell === 'string' ? shell : undefined;

export interface ComponentPreviewProps {
  component: ComponentPreviewData;
  size?: 'card' | 'hero' | 'full';
  example?: string;
  dark?: boolean;
  priority?: boolean;
  poster?: string;
  compact?: boolean;
  compactContent?: ReactNode;
}

/** One isolated, automatically interactive preview for every catalogue surface. */
export function ComponentPreview({ component, size = 'full', example, dark = false, priority = false, poster, compact = false, compactContent }: ComponentPreviewProps) {
  const container = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const visible = useRef(true);
  // The first gallery preview and detail preview can start fetching from the
  // server-rendered HTML, without waiting for the parent page to hydrate.
  const [active, setActive] = useState(priority || size === 'full');
  const [readySource, setReadySource] = useState<string | null>(null);
  const [scale, setScale] = useState(size === 'hero' ? 0.9 : 1);
  const source = `/component-preview/${encodeURIComponent(component.previewId)}?embed=1${example ? `&example=${encodeURIComponent(example)}` : ''}${dark ? '&theme=dark' : ''}`;
  const ready = active && readySource === source;
  const useCompact = Boolean(compact && previewDocument && homePreviewIds.has(component.previewId));
  const showPoster = poster && !ready && !dark;
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);

  const requestReadiness = useCallback(() => {
    if (useCompact && previewDocument) {
      const doc = frame.current?.contentDocument;
      if (!doc?.body || !doc.documentElement || !doc.getElementById('preview')) return;
      // Share already loaded font faces across documents without downloads.
      document.fonts.forEach(font => doc.fonts.add(font));
      const parentStyles = getComputedStyle(document.body);
      for (const name of ['--font-rendyn-sans', '--font-geist-mono']) {
        doc.body.style.setProperty(name, parentStyles.getPropertyValue(name));
      }
      doc.body.style.fontFamily = parentStyles.getPropertyValue('--font-rendyn-sans');
      doc.documentElement.classList.toggle('dark', dark);
      doc.documentElement.style.colorScheme = dark ? 'dark' : 'light';
      doc.documentElement.dataset.previewPaused = String(!visible.current);
      setPortalRoot(doc.getElementById('preview'));
      return;
    }
    frame.current?.contentWindow?.postMessage({ type: PREVIEW_READY_REQUEST }, window.location.origin);
  }, [useCompact, dark]);

  useEffect(() => {
    if (!portalRoot) return;
    let cancelled = false;
    let paint = requestAnimationFrame(() => {
      void portalRoot.ownerDocument.fonts.ready.then(() => {
        paint = requestAnimationFrame(() => { if (!cancelled) setReadySource(source); });
      });
    });
    return () => { cancelled = true; cancelAnimationFrame(paint); };
  }, [portalRoot, source]);

  useEffect(() => {
    const onReady = (event: MessageEvent<unknown>) => {
      if (isPreviewReadyMessage(event, frame.current?.contentWindow, window.location.origin)) {
        setReadySource(source);
        frame.current?.contentWindow?.postMessage({ type: 'rendyn:preview-visibility', visible: visible.current }, window.location.origin);
      }
    };
    window.addEventListener('message', onReady);
    // An eager iframe may finish before this page hydrates. Ask it to replay
    // readiness after our listener is attached so that signal cannot be lost.
    requestReadiness();
    return () => window.removeEventListener('message', onReady);
  }, [source, requestReadiness]);

  useEffect(() => {
    const element = container.current;
    if (!element || size === 'full') return;
    // Give every demo a usable layout width, including in a narrow mobile card.
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) {
        const carousel = component.previewId === 'cylinder-carousel';
        const minWidth = useCompact ? (carousel ? 420 : 320) : 560;
        const heightScale = useCompact ? height / (carousel ? 282 : 212) : 1;
        setScale(Math.min(heightScale, size === 'hero' ? 0.9 : 1, width / minWidth));
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [size, useCompact, component.previewId]);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    let nearby = false;
    const update = () => {
      const root = useCompact ? frame.current?.contentDocument?.documentElement : null;
      if (root) root.dataset.previewPaused = String(!nearby);
      frame.current?.contentWindow?.postMessage({ type: 'rendyn:preview-visibility', visible: nearby }, window.location.origin);
      if (size === 'full') return;
      // Load once on approach; scrolling away must preserve the document and demo state.
      if (nearby) setActive(true);
    };
    const observer = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      visible.current = nearby;
      update();
    }, { rootMargin: '160px 0px' });

    observer.observe(element);
    // Focus inside an iframe does not bubble as a React focus event.
    // Keep that document alive until focus returns to the surrounding page.
    window.addEventListener('focus', update);
    document.addEventListener('focusin', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('focus', update);
      document.removeEventListener('focusin', update);
    };
  }, [size, useCompact, component.previewId]);

  return (
    <div
      className={styles.preview}
      data-size={size}
      data-loaded={ready}
      data-dark={dark}
      aria-busy={active && !ready}
      ref={container}
      style={size !== 'full' ? { '--preview-scale': scale } as CSSProperties : undefined}
    >
      {showPoster && (
        // eslint-disable-next-line @next/next/no-img-element -- Static local preview while the isolated frame mounts.
        <img alt="" className={styles.poster} loading="lazy" src={poster} />
      )}
      {active && !ready && !showPoster && (
        <span className={styles.loading} role="status" aria-label={`Loading ${component.displayName ?? component.name}`}>
          <span aria-hidden="true" />
        </span>
      )}
      {active && (
        <iframe
          key={source}
          ref={frame}
          onLoad={requestReadiness}
          src={useCompact ? undefined : source}
          srcDoc={useCompact ? previewDocument : undefined}
          data-home-preview={component.previewId}
          data-preview-dark={dark}
          title={`${component.displayName ?? component.name} interactive preview`}
          sandbox="allow-scripts allow-same-origin"
          tabIndex={ready ? 0 : -1}
          aria-hidden={!ready}
        />
      )}
      {portalRoot && compactContent && createPortal(compactContent, portalRoot)}
    </div>
  );
}
