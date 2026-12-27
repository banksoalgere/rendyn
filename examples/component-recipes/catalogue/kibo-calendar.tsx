// Usage adapted from Kibo UI's pinned MIT source.
// Copyright (c) 2023 — Present shadcnblocks. See ./LICENSES.md.
'use client';

import { CalendarProvider, CalendarDate, CalendarDatePicker, CalendarMonthPicker, CalendarYearPicker,
  CalendarDatePagination, CalendarHeader, CalendarBody, CalendarItem } from '@/components/kibo-ui/calendar';

const features = [{
  id: 'design-review', name: 'Design review',
  startAt: new Date(2026, 10, 5), endAt: new Date(2026, 10, 5),
  status: { id: 'planned', name: 'Planned', color: '#64748b' },
}];

export function ProjectCalendar() {
  return (
    <CalendarProvider>
      <CalendarDate>
        <CalendarDatePicker><CalendarMonthPicker /><CalendarYearPicker start={2026} end={2027} /></CalendarDatePicker>
        <CalendarDatePagination />
      </CalendarDate>
      <CalendarHeader />
      <CalendarBody features={features}>
        {({ feature }) => <CalendarItem key={feature.id} feature={feature} />}
      </CalendarBody>
    </CalendarProvider>
  );
}
