import type { MetadataRoute } from 'next';
import { catalogueEntries } from '../lib/catalogue';
import { guides } from '../lib/guides';
import { siteOrigin } from '../lib/seo';
import { componentEditorialUpdatedAt, getComponentEditorial } from '../lib/component-editorial';
import { componentHref } from '../lib/catalogue-search';

const siteUrl = siteOrigin;
const publicRoutes = [
  '/',
  '/components',
  '/pricing',
  '/mcp/setup', '/mcp/claude', '/terms', '/blog',
  '/privacy',
  '/guides',
  '/collections/ai-agent-ui',
  '/collections/animated-react-components',
  ...guides.map((guide) => guide.href),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const componentPages: MetadataRoute.Sitemap = catalogueEntries.map((component) => {
    const editorial = getComponentEditorial(component.slug);
    const updatedAt = editorial?.updatedAt ?? (editorial ? componentEditorialUpdatedAt : component.updatedAt);
    return {
      url: `${siteUrl}${componentHref(component.publicSlug)}`,
      lastModified: new Date(Math.max(Date.parse(component.updatedAt), Date.parse(updatedAt))),
      changeFrequency: 'monthly',
      priority: 0.8,
    };
  });

  return [
    ...publicRoutes.map((route) => {
      const updatedAt = guides.find((guide) => guide.href === route)?.updatedAt;
      return {
        url: `${siteUrl}${route}`,
        // Omit lastmod when this route has no maintained content revision date.
        ...(updatedAt ? { lastModified: new Date(updatedAt) } : {}),
        changeFrequency: route === '/' || route === '/components' ? 'weekly' as const : 'monthly' as const,
        priority: route === '/' ? 1 : route === '/components' ? 0.9 : 0.7,
      };
    }),
    ...componentPages,
  ];
}
