import Link from 'next/link'
import { pageMetadata } from '@/lib/site'
import { ContentSection, PageHero } from '@/components/landing/ContentPage'
import { LandingCta } from '@/components/landing/LandingCta'
import { TrialButton } from '@/components/landing/TrialButton'
import { PUBLIC_PLANS } from '@/components/landing/pricing-data'

export const metadata = pageMetadata({
  title: 'Business File Sharing Without Per-User Pricing | TeamVault',
  description:
    'Flat-rate business file storage with unlimited users. See when storage-based pricing costs less than per-user licenses, and when it does not.',
  path: '/file-sharing-without-per-user-pricing',
})

const RATE = 15

export default function FlatRatePage() {
  const plans = PUBLIC_PLANS.filter((p) => p.priceMonthly !== null)
  return (
    <>
      <PageHero
        title="Business file sharing without per-user pricing"
        lead="TeamVault charges a flat monthly rate for storage. Add an employee, a client or a whole subcontracting crew and the price does not change."
        actions={
          <>
            <TrialButton />
            <Link href="/pricing" className="tv-btn tv-btn-secondary tv-btn-lg">
              See plans
            </Link>
          </>
        }
      />
      <ContentSection title="Where the break-even point is" subtle>
        <p>
          Divide the flat price by what you would pay per user. At an assumed ${RATE} per user, these are the numbers of
          people at which each plan becomes cheaper:
        </p>
        <div className="tv-table-wrap" role="region" aria-label="Pricing comparison" tabIndex={0}>
          <table className="tv-table">
            <caption>Break-even at ${RATE} per user per month</caption>
            <thead>
              <tr>
                <th scope="col">Plan</th>
                <th scope="col">Storage</th>
                <th scope="col">Price</th>
                <th scope="col">Cheaper from</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((p) => (
                <tr key={p.id}>
                  <th scope="row">{p.name}</th>
                  <td>{p.storage}</td>
                  <td>${p.priceMonthly}</td>
                  <td>{Math.floor(p.priceMonthly! / RATE) + 1} users</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          ${RATE} is only an example. <Link href="/pricing#calculator">Use the calculator</Link> with your own rate.
        </p>
      </ContentSection>
      <ContentSection title="What “unlimited users” covers">
        <p>
          Everyone you invite gets their own sign-in, folder permissions and entries in the audit log. There is no separate
          guest tier and no charge for read-only accounts. That means you can stop sharing logins, which is usually what
          makes an access log useless.
        </p>
        <p>The limits that do vary by plan are storage, the monthly verified download allowance and recycle bin retention.</p>
      </ContentSection>
      <ContentSection title="When per-user pricing is the better deal" subtle>
        <p>
          If your group is small and everyone writes documents together, a per-user suite with email, word processing and
          live co-editing may be worth more to you. TeamVault stores, controls and distributes files. It does not include
          an office suite.
        </p>
        <p>Many organizations need both: a suite for the people who write, and TeamVault for everyone who reads.</p>
      </ContentSection>
      <LandingCta heading="Add everyone who needs access" />
    </>
  )
}
