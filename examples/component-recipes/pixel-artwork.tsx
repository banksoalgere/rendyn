'use client';

import { PixelImage } from '@/components/magicui/pixel-image';
import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function PixelArtwork({ src, description }: { src: string; description: string }) {
  // Keep random tile delays out of the server/client hydration comparison.
  const mounted = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  return (
    <figure className="m-0">
      {/* The imported effect repeats img elements. Describe the whole image once. */}
      <div className="size-72 md:size-96" aria-hidden="true">
        {mounted && <div className="motion-reduce:hidden">
          <PixelImage src={src} grid="6x4" maxAnimationDelay={500} />
        </div>}
        <img
          src={src}
          alt=""
          width={384}
          height={384}
          className={`${mounted ? 'hidden motion-reduce:block' : 'block'} size-72 rounded-[2.5rem] object-cover md:size-96`}
        />
      </div>
      <figcaption className="mt-3 max-w-sm text-sm">{description}</figcaption>
    </figure>
  );
}
