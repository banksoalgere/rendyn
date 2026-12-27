import '../globals.css';
import '../styles/editorial-guides.css';
import '../styles/editorial.css';
import { pageMetadata } from '../../lib/seo';
import type { Metadata } from 'next';
import { GuideIndex } from '../components/guide-index';

export const metadata: Metadata = pageMetadata(
  'AI Coding & UI Design Guides | Rendyn',
  'Practical guides to designing and building with Claude Code, Cursor, Codex and ChatGPT. Find workflows, prompts and templates for better interfaces.',
  '/guides',
);

export default function GuidesPage() {
  return <GuideIndex />;
}
