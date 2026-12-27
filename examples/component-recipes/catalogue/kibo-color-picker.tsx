// Usage adapted from Kibo UI's pinned MIT source.
// Copyright (c) 2023 — Present shadcnblocks. See ./LICENSES.md.
"use client";

import {
  ColorPicker,
  ColorPickerAlpha,
  ColorPickerEyeDropper,
  ColorPickerFormat,
  ColorPickerHue,
  ColorPickerOutput,
  ColorPickerSelection,
} from "@/components/kibo-ui/color-picker";

const Example = () => (
  <ColorPicker className="max-w-sm rounded-md border bg-background p-4 shadow-sm">
    <ColorPickerSelection />
    <div className="flex items-center gap-4">
      <ColorPickerEyeDropper />
      <div className="grid w-full gap-1">
        <ColorPickerHue />
        <ColorPickerAlpha />
      </div>
    </div>
    <div className="flex items-center gap-2">
      <ColorPickerOutput />
      <ColorPickerFormat />
    </div>
  </ColorPicker>
);

export default Example;
