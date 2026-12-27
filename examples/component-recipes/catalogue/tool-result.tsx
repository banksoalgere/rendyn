// Usage adapted from beUI's pinned MIT source.
// Copyright (c) 2026 Saurabh Chauhan. See ./LICENSES.md.
'use client';

import { ToolResult, ToolResultOutput } from '@/components/agents/tool-result';

export function RecordedBuildResult({ output, succeeded }: { output: string; succeeded: boolean }) {
  return (
    <ToolResult tool="build" title="Recorded build output" kind="terminal" status={succeeded ? 'success' : 'error'}>
      <ToolResultOutput language="bash">{output}</ToolResultOutput>
    </ToolResult>
  );
}
