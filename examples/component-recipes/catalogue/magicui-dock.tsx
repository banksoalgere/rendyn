// Usage adapted from Magic UI's pinned MIT source.
// Copyright (c) Magic UI. See ./LICENSES.md.
'use client';

import { Home, Search, Settings } from "lucide-react"

import { Dock, DockIcon } from "@/components/magicui/dock"

export function ComponentExample() {
  return (
    <Dock>
  <DockIcon>
    <Home />
  </DockIcon>
  <DockIcon>
    <Settings />
  </DockIcon>
  <DockIcon>
    <Search />
  </DockIcon>
</Dock>
  );
}
