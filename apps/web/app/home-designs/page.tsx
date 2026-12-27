import type { Metadata } from 'next';
import '../globals.css';
import { defaultHomeDesign, homeDesigns } from './designs';
import { Landing } from './landing';

export const metadata: Metadata = {
  title: 'Rendyn homepage concepts',
  robots: { index: false, follow: false },
};

export default async function HomeDesigns({
  searchParams,
}: {
  searchParams: Promise<{ design?: string | string[] }>;
}) {
  const { design: selected } = await searchParams;
  const design = homeDesigns.find(({ id }) => id === selected) ?? defaultHomeDesign;

  return <Landing design={design} review />;
}
