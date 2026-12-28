'use client'

import React, { useState } from 'react'
import { PUBLIC_PLANS } from './pricing-data'

const USER_PRESETS = [25, 60, 150, 300]
const SEAT_RATES = [10, 15, 20, 25]
const PLAN_TIERS = PUBLIC_PLANS.filter((p) => p.priceMonthly !== null).map((p) => ({
  id: p.id,
  label: `${p.name} (${p.storage})`,
  price: p.priceMonthly!,
}))

export function CostCalculator() {
  const [users, setUsers] = useState(60)
  const [seatRate, setSeatRate] = useState(15)
  const [planIndex, setPlanIndex] = useState(0)

  const selectedPlan = PLAN_TIERS[planIndex]
  const perUserMonthly = users * seatRate
  const annualDifference = (perUserMonthly - selectedPlan.price) * 12

  return (
    <div className="tv-calc-box">
      <div className="tv-calc-header">
        <div>
          <h3 className="tv-h3" style={{ marginBottom: '0.15rem' }}>
            Compare per-user and flat pricing
          </h3>
          <p style={{ fontSize: '0.825rem', color: 'var(--tv-ink-muted)' }}>
            Include employees, clients, contractors, and partners who need access.
          </p>
        </div>
      </div>

      <div className="tv-calc-controls">
        <div>
          <div className="tv-calc-label-row">
            <label htmlFor="tv-calc-users">Total people accessing files</label>
            <span className="tv-calc-val">{users.toLocaleString('en-US')} users</span>
          </div>
          <input
            id="tv-calc-users"
            type="range"
            min={10}
            max={500}
            step={5}
            value={users}
            onChange={(e) => setUsers(Number(e.target.value))}
            className="tv-range"
          />
          <div className="tv-preset-row" role="group" aria-label="Common user counts">
            {USER_PRESETS.map((n) => (
              <button
                key={n}
                type="button"
                className={`tv-preset-btn ${users === n ? 'active' : ''}`}
                aria-pressed={users === n}
                onClick={() => setUsers(n)}
              >
                {n} users
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="tv-calc-label-row">
            <span id="tv-calc-rate-label" className="tv-calc-label">Assumed per-user license rate</span>
            <span className="tv-calc-val">${seatRate}/user/mo</span>
          </div>
          <div className="tv-preset-row" role="group" aria-labelledby="tv-calc-rate-label">
            {SEAT_RATES.map((rate) => (
              <button
                key={rate}
                type="button"
                className={`tv-preset-btn ${seatRate === rate ? 'active' : ''}`}
                aria-pressed={seatRate === rate}
                onClick={() => setSeatRate(rate)}
              >
                ${rate}/user
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="tv-calc-label-row">
            <span id="tv-calc-plan-label" className="tv-calc-label">TeamVault storage tier</span>
            <span className="tv-calc-val">${selectedPlan.price}/mo flat</span>
          </div>
          <div className="tv-preset-row" role="group" aria-labelledby="tv-calc-plan-label">
            {PLAN_TIERS.map((tier, idx) => (
              <button
                key={tier.id}
                type="button"
                className={`tv-preset-btn ${planIndex === idx ? 'active' : ''}`}
                aria-pressed={planIndex === idx}
                onClick={() => setPlanIndex(idx)}
              >
                {tier.label}, ${tier.price}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="tv-calc-results">
        <div className="tv-calc-metric">
          <div className="tv-calc-metric-label">Per-user licensing</div>
          <div className="tv-calc-metric-price">${perUserMonthly.toLocaleString('en-US')}/mo</div>
          <div className="tv-calc-metric-sub">
            {users} users &times; ${seatRate}/user
          </div>
        </div>

        <div className="tv-calc-metric tv-calc-metric-highlight">
          <div className="tv-calc-metric-label">TeamVault {selectedPlan.label}</div>
          <div className="tv-calc-metric-price">${selectedPlan.price}/mo</div>
          <div className="tv-calc-metric-sub">Unlimited users included</div>
        </div>
      </div>

      <p className="tv-calc-savings" aria-live="polite">
        {annualDifference > 0 ? (
          <>
            <span>TeamVault costs less by</span>
            <strong>${annualDifference.toLocaleString('en-US')} a year</strong>
          </>
        ) : (
          <span>At these numbers, per-user pricing costs the same or less.</span>
        )}
      </p>

      <p className="tv-calc-footnote">
        The per-user rate is your assumption, not a quote from any vendor. Compare what each product includes as well as its price.
      </p>
    </div>
  )
}
