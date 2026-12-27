// Usage adapted from beUI's pinned MIT source.
// Copyright (c) 2026 Saurabh Chauhan. See ./LICENSES.md.
'use client';

import { StreamingResponse, type StreamingResponseStatus } from '@/components/agents/streaming-response';

export function AssistantReply({ text, status, onRetry }: {
  text: string;
  status: StreamingResponseStatus;
  onRetry?: () => void;
}) {
  return (
    <StreamingResponse status={status} copyText={text} onRetry={onRetry}>
      <p className="whitespace-pre-wrap">{text}</p>
    </StreamingResponse>
  );
}
