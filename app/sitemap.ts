// The Farm School - sitemap.xml
import type { MetadataRoute } from 'next';

const SITE = 'https://thefarmschool.co.in';

const PAGES = [
  '',
  '/about',
  '/founder',
  '/programs',
  '/farm-club',
  '/campus',
  '/collaborate',
  '/stories',
  '/gallery',
  '/contact',
  '/events',
  '/privacy',
  '/media-consent',
  '/booking-terms',
  '/accessibility',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(path => ({
    url: `${SITE}${path || '/'}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }));
}
