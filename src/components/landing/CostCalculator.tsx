'use client'

import React, { useState } from 'react'

const USER_PRESETS = [25, 60, 150, 300]
const SEAT_RATES = [10, 15, 20, 25]
const PLAN_TIERS = [
  { id: 'team', label: 'Team (1 TB)', price: 25 },
  { id: 'pro', label: 'Pro (5 TB)', price: 99 },
  { id: 'business', label: 'Business (8 TB)', price: 199 },
] as const

export function CostCalculator() {
  const [users, setUsers] = useState(60)
  const [seatRate, setSeatRate] = useState(15)
  const [planIndex, setPlanIndex] = useState(0)

  const selectedPlan = PLAN_TIERS[planIndex]
  const perUserMonthly = users * seatRate
  const monthlySavings = Math.max(0, perUserMonthly - selectedPlan.price)
  const annualSavings = monthlySavings * 12

  return (
    <div className="tv-calc-box" aria-label="Per-user versus flat-rate cost comparison calculator">
      <div className="tv-calc-header">
        <div>
          <h3 className="tv-h3" style={{ marginBottom: '0.15rem' }}>
            Estimate your monthly software cost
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
                onClick={() => setPlanIndex(idx)}
              >
                {tier.label} — ${tier.price}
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

      {monthlySavings > 0 && (
        <div className="tv-calc-savings">
          <span>Estimated annual difference</span>
          <strong>${annualSavings.toLocaleString('en-US')}/year</strong>
        </div>
      )}

      <p className="tv-calc-footnote">
        Illustrative comparison based on your selected per-user rate ({users} &times; ${seatRate} vs. TeamVault&apos;s published flat monthly rate).
      </p>
    </div>
  )
}
