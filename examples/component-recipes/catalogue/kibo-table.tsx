// Usage adapted from Kibo UI's pinned MIT source.
// Copyright (c) 2023 — Present shadcnblocks. See ./LICENSES.md.
'use client';

import { type ColumnDef, TableProvider, TableHeader, TableHeaderGroup, TableHead,
  TableBody, TableRow, TableCell, TableColumnHeader } from '@/components/kibo-ui/table';

type Project = { id: string; name: string; status: string };
const columns: ColumnDef<Project>[] = [
  { accessorKey: 'name', header: ({ column }) => <TableColumnHeader column={column} title="Project" /> },
  { accessorKey: 'status', header: 'Status' },
];

export function ProjectTable({ projects }: { projects: Project[] }) {
  return (
    <TableProvider columns={columns} data={projects}>
      <TableHeader>
        {({ headerGroup }) => <TableHeaderGroup key={headerGroup.id} headerGroup={headerGroup}>
          {({ header }) => <TableHead key={header.id} header={header} />}
        </TableHeaderGroup>}
      </TableHeader>
      <TableBody>
        {({ row }) => <TableRow key={row.id} row={row}>
          {({ cell }) => <TableCell key={cell.id} cell={cell} />}
        </TableRow>}
      </TableBody>
    </TableProvider>
  );
}
