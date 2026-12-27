import type { Metadata } from 'next';
import './globals.css';
import { homeDescription, homeStructuredData, homeTitle, pageMetadata } from '../lib/seo';
import { defaultHomeDesign } from './home-designs/designs';
import { Landing } from './home-designs/landing';

export const metadata: Metadata = pageMetadata(homeTitle, homeDescription, '/');

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData).replace(/</g, '\\u003c') }}
      />
      <Landing design={defaultHomeDesign} />
    </>
  );
}
