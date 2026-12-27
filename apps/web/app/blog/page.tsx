import '../globals.css';
import '../styles/editorial-guides.css';
import '../styles/editorial.css';
import { pageMetadata } from '../../lib/seo';
import type { Metadata } from 'next';
import { GuideIndex } from '../components/guide-index';

export const metadata: Metadata = pageMetadata(
  'Blog | Rendyn', 'Articles on app design and templates for coding agents.', '/blog',
);

export default function BlogPage() {
  return <GuideIndex blog />;
}
