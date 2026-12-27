'use client';

import { ImageGeneration, type ImageGenerationStatus } from '@/components/agents/image-generation';

export function ImageJob({ status, imageUrl, onRetry }: {
  status: ImageGenerationStatus;
  imageUrl?: string;
  onRetry?: () => void;
}) {
  return (
    <figure className="m-0 max-w-md">
      <ImageGeneration
        status={status}
        label="Illustration for the project cover"
        prompt="A quiet blue landscape"
        aspectRatio="4 / 3"
        size="fluid"
        onRetry={onRetry}
      >
        {imageUrl && <img src={imageUrl} alt="" width={800} height={600} />}
      </ImageGeneration>
      <figcaption className="mt-3 text-sm">Project cover illustration</figcaption>
    </figure>
  );
}
