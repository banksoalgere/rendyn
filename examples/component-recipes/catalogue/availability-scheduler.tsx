// Usage adapted from beUI's pinned MIT source.
// Copyright (c) 2026 Saurabh Chauhan. See ./LICENSES.md.
"use client";

import { AvailabilityScheduler } from "@/components/motion/availability-scheduler";

export function AvailabilitySchedulerPreview() {
  return (
    <div className="flex w-full justify-center">
      <AvailabilityScheduler />
    </div>
  );
}
