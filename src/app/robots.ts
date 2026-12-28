import type { MetadataRoute } from 'next'
import { isCommercialMode } from '@/lib/config'
import { SITE_URL } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  // A self-hosted vault is private: keep it out of search engines.
  if (!isCommercialMode()) return { rules: [{ userAgent: '*', disallow: '/' }] }

  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/vault', '/auth/', '/api/', '/master-admin', '/download/'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
