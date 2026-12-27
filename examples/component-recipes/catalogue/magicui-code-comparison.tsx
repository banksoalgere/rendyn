// Usage adapted from Magic UI's pinned MIT source.
// Copyright (c) Magic UI. See ./LICENSES.md.
'use client';

import { CodeComparison } from '@/components/magicui/code-comparison';

export function LabelComparison() {
  return (
    <CodeComparison
      beforeCode={'<button>Continue</button>'}
      afterCode={'<button>Save draft</button>'}
      language="tsx"
      filename="button.tsx"
      lightTheme="github-light"
      darkTheme="github-dark"
    />
  );
}
