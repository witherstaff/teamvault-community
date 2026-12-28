import Link from 'next/link'
import { pageMetadata } from '@/lib/site'
import { ContentSection, JsonLd, PageHero } from '@/components/landing/ContentPage'
import { CostCalculator } from '@/components/landing/CostCalculator'
import { LandingCta } from '@/components/landing/LandingCta'
import { LandingFaq } from '@/components/landing/LandingFaq'
import { PlanGrid } from '@/components/landing/LandingPricing'
import { PRICING_FAQ, faqSchema } from '@/components/landing/faq-data'

export const metadata = pageMetadata({
  title: 'Pricing | TeamVault',
  description:
    'TeamVault Cloud plans: $25, $99 or $199 a month for 1, 5 or 8 TB, all with unlimited users. 14-day free trial. Self-hosted Community Edition also available.',
  path: '/pricing',
})

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[faqSchema(PRICING_FAQ)]} />
      <PageHero
        title="Pay for storage, not people"
        lead="Each plan has a flat monthly price and unlimited users. Pick the one that fits the files you store."
        actions={null}
      />
      <section className="tv-section tv-section-flush" aria-label="Plans">
        <div className="tv-container">
          <PlanGrid headingLevel={2} />
        </div>
      </section>
      <section id="calculator" className="tv-section tv-section-subtle" aria-labelledby="calculator-heading">
        <div className="tv-container tv-problem-grid">
          <div>
            <h2 id="calculator-heading" className="tv-h2">
              Compare with per-user pricing
            </h2>
            <p className="tv-lead">
              Count everyone who needs a file, including clients and contractors. Then enter what you pay per user today.
            </p>
            <p className="tv-body tv-gap-top">
              Flat pricing helps most when you have many readers. A small team that edits documents together may be better
              served by a per-user product that includes an office suite, which TeamVault does not.
            </p>
          </div>
          <CostCalculator />
        </div>
      </section>
      <ContentSection title="Running it yourself">
        <p>
          Community Edition has no license fee for internal use and no user limit. You supply the hosting, storage,
          database and sign-in service, and you handle updates and backups.
        </p>
        <p>
          <Link href="/community">What Community Edition involves</Link>
        </p>
      </ContentSection>
      <LandingFaq items={PRICING_FAQ} heading="Billing questions" subtle />
      <LandingCta />
    </>
  )
}
