import type { Metadata } from 'next'
import { isCommercialMode } from '@/lib/config'
import { SITE_URL, pageMetadata } from '@/lib/site'
import { MarketingShell } from '@/components/landing/MarketingShell'
import { SelfHostedSignIn } from '@/components/landing/SelfHostedSignIn'
import { LandingHero } from '@/components/landing/LandingHero'
import { LandingProblem } from '@/components/landing/LandingProblem'
import { LandingFeatures } from '@/components/landing/LandingFeatures'
import { LandingSolutions } from '@/components/landing/LandingSolutions'
import { DeploymentComparison } from '@/components/landing/DeploymentComparison'
import { LandingPricing } from '@/components/landing/LandingPricing'
import { LandingSecurity } from '@/components/landing/LandingSecurity'
import { CommunityIntro } from '@/components/landing/CommunityIntro'
import { LandingFaq } from '@/components/landing/LandingFaq'
import { LandingCta } from '@/components/landing/LandingCta'
import { JsonLd } from '@/components/landing/ContentPage'
import { HOME_FAQ, faqSchema } from '@/components/landing/faq-data'
import { PLAN_OFFERS } from '@/components/landing/pricing-data'

export function generateMetadata(): Metadata {
  if (!isCommercialMode()) {
    return { title: { absolute: 'Sign in | TeamVault' }, robots: { index: false, follow: false } }
  }
  return pageMetadata({
    title: 'TeamVault: Secure File Distribution Without Per-User Pricing',
    description:
      'Share business files with unlimited users from $25 a month. Folder permissions, PDF watermarking and download logs. Hosted for you, or self-hosted.',
    path: '/',
  })
}

const structuredData = [
  {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'TeamVault',
    url: SITE_URL,
    logo: `${SITE_URL}/images/teamvault-shield-name.png`,
  },
  {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#software`,
    name: 'TeamVault',
    url: SITE_URL,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Windows, Linux',
    description:
      'Business file management and document distribution with storage-based pricing and unlimited users.',
    offers: PLAN_OFFERS,
    publisher: { '@id': `${SITE_URL}/#organization` },
  },
  faqSchema(HOME_FAQ),
]

export default function HomePage() {
  if (!isCommercialMode()) return <SelfHostedSignIn />

  return (
    <MarketingShell>
      <JsonLd data={structuredData} />
      <LandingHero />
      <LandingProblem />
      <LandingFeatures />
      <LandingSolutions />
      <DeploymentComparison />
      <LandingPricing />
      <CommunityIntro />
      <LandingSecurity />
      <LandingFaq items={HOME_FAQ} />
      <LandingCta />
    </MarketingShell>
  )
}
