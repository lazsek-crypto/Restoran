import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/config';

// Pages that must stay out of Google carry `noindex`; blocking them here would
// stop Google from ever reading it.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${SITE_URL}/sitemap.xml` };
}
