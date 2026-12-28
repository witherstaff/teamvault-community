import type { Metadata } from 'next'

/**
 * Public website constants. Used only by marketing pages, metadata, robots and
 * sitemap. Application links keep using APP_URL from lib/config.
 */

/** Force https on real hosts: an http:// value would leak into canonicals and social tags. */
function resolveSiteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_APP_URL || 'https://www.teamvault.cloud').trim().replace(/\/+$/, '')
  const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)(:|$)/i.test(raw)
  return isLocal ? raw : raw.replace(/^http:\/\//i, 'https://')
}

export const SITE_URL = resolveSiteUrl()

export const GITHUB_URL = 'https://github.com/witherstaff/teamvault-community'
export const LICENSE_URL = `${GITHUB_URL}/blob/main/LICENSE`
export const INSTALL_URL = `${GITHUB_URL}/blob/main/INSTALLATION.md`
export const DEPLOYMENT_URL = `${GITHUB_URL}/blob/main/docs/DEPLOYMENT.md`
export const ISSUES_URL = `${GITHUB_URL}/issues`

export const SUPPORT_EMAIL = 'support@teamvault.cloud'
export const SALES_EMAIL = 'enterprise@teamvault.cloud'
export const LICENSING_EMAIL = 'licensing@teamvault.cloud'

export const OG_IMAGE = {
  url: `${SITE_URL}/images/og-image.png`,
  width: 1200,
  height: 630,
  alt: 'TeamVault: secure file distribution without per-user pricing',
}

interface PageMetaInput {
  title: string
  description: string
  path: string
  /** Keep a page out of search results, e.g. draft legal text. */
  noindex?: boolean
}

export function pageMetadata({ title, description, path, noindex }: PageMetaInput): Metadata {
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true, googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 } },
    openGraph: { type: 'website', url, siteName: 'TeamVault', title, description, images: [OG_IMAGE], locale: 'en_US' },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  }
}
