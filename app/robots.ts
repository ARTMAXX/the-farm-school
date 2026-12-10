// The Farm School - robots.txt
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: 'https://thefarmschool.co.in/sitemap.xml',
    host: 'https://thefarmschool.co.in',
  };
}
