'use client'

import React, { useState } from 'react'
import { PUBLIC_PLANS } from './pricing-data'

interface LandingPricingProps {
  isCommercial?: boolean
}

function PlanCheck() {
  return (
    <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  )
}

export function LandingPricing({ isCommercial = true }: LandingPricingProps) {
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null)
  const [checkoutError, setCheckoutError] = useState<string | null>(null)

  if (!isCommercial) return null

  const startCheckout = async (planId: string) => {
    if (checkoutLoading) return
    setCheckoutLoading(planId)
    setCheckoutError(null)
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || `Server error (${res.status})`)
      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error('Checkout session did not return a redirect URL.')
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to start checkout. Please try again.'
      setCheckoutError(msg)
    } finally {
      setCheckoutLoading(null)
    }
  }

  return (
    <section id="pricing" className="tv-section" aria-labelledby="pricing-heading">
      <div className="tv-container">
        <div className="tv-section-head tv-section-head-center">
          <span className="tv-eyebrow">Pricing</span>
          <h2 id="pricing-heading" className="tv-h2">
            Pay for storage capacity, not per-user seats.
          </h2>
          <p className="tv-lead">
            Every plan includes unlimited users, role-based folder permissions, PDF watermarking, and the full activity audit log.
          </p>
        </div>

        {checkoutError && (
          <div
            role="alert"
            style={{
              maxWidth: 680,
              margin: '0 auto 1.5rem',
              padding: '0.875rem 1rem',
              borderRadius: 8,
              background: 'var(--tv-danger-soft)',
              border: '1px solid #FECACA',
              color: 'var(--tv-danger)',
              fontSize: '0.875rem',
            }}
          >
            {checkoutError}
          </div>
        )}

        <div className="tv-pricing-grid">
          {PUBLIC_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`tv-plan-card ${plan.featured ? 'tv-plan-card-featured' : ''}`}
            >
              <div className="tv-plan-header">
                <span className="tv-plan-name">{plan.name}</span>
                {plan.featured && <span className="tv-plan-tag">Most popular</span>}
              </div>

              <div className="tv-plan-price">
                {plan.priceDisplay}
                {plan.priceSuffix && <span>{plan.priceSuffix}</span>}
              </div>

              <p className="tv-plan-desc">{plan.summary}</p>

              <ul className="tv-plan-list">
                {plan.highlights.map((item) => (
                  <li key={item}>
                    <PlanCheck />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {plan.priceMonthly !== null ? (
                <button
                  type="button"
                  onClick={() => startCheckout(plan.id)}
                  disabled={checkoutLoading !== null}
                  className={`tv-btn ${plan.featured ? 'tv-btn-primary' : 'tv-btn-secondary'}`}
                  style={{ width: '100%' }}
                >
                  {checkoutLoading === plan.id ? 'Starting trial…' : 'Start 14-day free trial'}
                </button>
              ) : (
                <a
                  href="mailto:enterprise@teamvault.cloud?subject=TeamVault%20Enterprise%20Inquiry"
                  className="tv-btn tv-btn-secondary"
                  style={{ width: '100%' }}
                >
                  Contact sales
                </a>
              )}
            </div>
          ))}
        </div>

        <p className="tv-pricing-note">
          All paid plans start with a 14-day free trial. You will not be charged until the trial ends, and you can cancel anytime before then.
        </p>

        {/* Plan comparison table */}
        <div className="tv-compare-wrap">
          <table className="tv-compare-table">
            <caption>Plan comparison — all figures verified against workspace quotas</caption>
            <thead>
              <tr>
                <th scope="col">Capability</th>
                <th scope="col">Team ($25/mo)</th>
                <th scope="col">Pro ($99/mo)</th>
                <th scope="col">Business ($199/mo)</th>
                <th scope="col">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Users (internal &amp; external)</th>
                <td>Unlimited</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <th scope="row">Included storage</th>
                <td>1 TB</td>
                <td>5 TB</td>
                <td>8 TB</td>
                <td>Custom</td>
              </tr>
              <tr>
                <th scope="row">Verified downloads allowance</th>
                <td>100 / month</td>
                <td>500 / month</td>
                <td>5,000 / month</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <th scope="row">Recycle bin retention</th>
                <td>30 days</td>
                <td>90 days</td>
                <td>365 days</td>
                <td>Indefinite</td>
              </tr>
              <tr>
                <th scope="row">Role &amp; folder access control</th>
                <td>Included</td>
                <td>Included</td>
                <td>Included</td>
                <td>Included</td>
              </tr>
              <tr>
                <th scope="row">Dynamic PDF watermarking &amp; /verify</th>
                <td>Included</td>
                <td>Included</td>
                <td>Included</td>
                <td>Included</td>
              </tr>
              <tr>
                <th scope="row">Full activity audit log</th>
                <td>Included</td>
                <td>Included</td>
                <td>Included</td>
                <td>Included</td>
              </tr>
              <tr>
                <th scope="row">TeamVault Drive (Windows &amp; Linux)</th>
                <td>Included</td>
                <td>Included</td>
                <td>Included</td>
                <td>Included</td>
              </tr>
              <tr>
                <th scope="row">Country geofencing &amp; bypass codes</th>
                <td>Included</td>
                <td>Included</td>
                <td>Included</td>
                <td>Included</td>
              </tr>
              <tr>
                <th scope="row">Slack integration</th>
                <td>Included</td>
                <td>Included</td>
                <td>Included</td>
                <td>Included</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
