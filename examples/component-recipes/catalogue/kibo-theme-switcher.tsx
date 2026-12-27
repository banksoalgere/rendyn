// Usage adapted from Kibo UI's pinned MIT source.
// Copyright (c) 2023 — Present shadcnblocks. See ./LICENSES.md.
"use client";

import { ThemeSwitcher } from "@/components/kibo-ui/theme-switcher";
import { useState } from "react";

const Example = () => {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");

  return (
    <ThemeSwitcher defaultValue="system" onChange={setTheme} value={theme} />
  );
};

export default Example;
