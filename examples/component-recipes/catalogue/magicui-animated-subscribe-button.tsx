// Usage adapted from Magic UI's pinned MIT source.
// Copyright (c) Magic UI. See ./LICENSES.md.
'use client';

import { AnimatedSubscribeButton } from '@/components/magicui/animated-subscribe-button';

export function SubscribeAction({ subscribed, onSubscribe }: {
  subscribed: boolean;
  onSubscribe: () => void;
}) {
  return (
    <AnimatedSubscribeButton type="button" subscribeStatus={subscribed} disabled={subscribed} onClick={onSubscribe}>
      <span>Subscribe to updates</span>
      <span>Subscribed</span>
    </AnimatedSubscribeButton>
  );
}
