import type { MetadataRoute } from 'next'
import { isCommercialMode } from '@/lib/config'
import { SITE_URL } from '@/lib/site'

/** Draft legal pages are noindex, so they are left out until final text is in place. */
const PATHS = [
  '',
  '/pricing',
  '/community',
  '/secure-document-distribution',
  '/file-sharing-without-per-user-pricing',
  '/self-hosted-file-sharing',
  '/solutions/msp',
  '/solutions/engineering',
  '/tutorial',
  '/verify',
  '/agent',
]

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isCommercialMode()) return []
  return PATHS.map((path) => ({ url: `${SITE_URL}${path}` }))
}
