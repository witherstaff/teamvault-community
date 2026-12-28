import React from 'react'
import Link from 'next/link'
import { SALES_EMAIL } from '@/lib/site'
import { PlanButton } from './PlanButton'
import { PUBLIC_PLANS } from './pricing-data'

export function PlanGrid({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <>
      <div className="tv-pricing-grid">
        {PUBLIC_PLANS.map((plan) => (
          <div key={plan.id} className="tv-plan-card">
            <Heading className="tv-plan-name">{plan.name}</Heading>
            <p className="tv-plan-price">
              {plan.priceMonthly === null ? (
                'Custom'
              ) : (
                <>
                  ${plan.priceMonthly}
                  <span> /month</span>
                </>
              )}
            </p>
            <p className="tv-plan-desc">{plan.summary}</p>
            <dl className="tv-plan-facts">
              <div>
                <dt>Storage</dt>
                <dd>{plan.storage}</dd>
              </div>
              <div>
                <dt>Users</dt>
                <dd>Unlimited</dd>
              </div>
              <div>
                <dt>Verified downloads</dt>
                <dd>{plan.verifiedDownloads}</dd>
              </div>
              <div>
                <dt>Recycle bin</dt>
                <dd>{plan.recycleBin}</dd>
              </div>
            </dl>
            {plan.id === 'enterprise' ? (
              <a
                href={`mailto:${SALES_EMAIL}?subject=TeamVault%20Enterprise`}
                className="tv-btn tv-btn-secondary tv-btn-block"
              >
                Contact sales
              </a>
            ) : (
              <PlanButton planId={plan.id} planName={plan.name} />
            )}
          </div>
        ))}
      </div>
      <p className="tv-pricing-note">
        Every plan includes folder permissions, watermarking, the audit log, version history, desktop sync, country rules
        and Slack integration. Trials last 14 days and need a card at checkout.
      </p>
    </>
  )
}

export function LandingPricing() {
  return (
    <section id="pricing" className="tv-section tv-section-subtle" aria-labelledby="pricing-heading">
      <div className="tv-container">
        <div className="tv-section-head">
          <h2 id="pricing-heading" className="tv-h2">
            Pay for storage, not people
          </h2>
          <p className="tv-lead">
            Choose a plan by how much you store. <Link href="/pricing">Compare costs and trial terms</Link>
          </p>
        </div>
        <PlanGrid />
      </div>
    </section>
  )
}
