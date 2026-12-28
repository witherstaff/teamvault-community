'use client'

import React, { useState } from 'react'
import { useUser } from '@auth0/nextjs-auth0/client'
import { startTrial, type TrialPlanId } from './start-trial'

/**
 * New visitors create an account first, then /vault opens checkout for this plan,
 * so the workspace is always linked to the account that bought it. Signed-in
 * users go straight to checkout.
 */
export function PlanButton({ planId, planName }: { planId: TrialPlanId; planName: string }) {
  const { user } = useUser()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const onClick = async () => {
    if (!user) {
      startTrial(planId)
      return
    }
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId }),
      })
      const data = await res.json()
      if (!res.ok || !data.url) throw new Error(data.error || 'Checkout did not open. Please try again.')
      window.location.href = data.url
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Checkout did not open. Please try again.')
      setLoading(false)
    }
  }

  return (
    <>
      <button type="button" onClick={onClick} disabled={loading} className="tv-btn tv-btn-primary tv-btn-block">
        {loading ? 'Opening checkout…' : 'Start free trial'}
        <span className="tv-sr-only"> of the {planName} plan</span>
      </button>
      {error && (
        <p role="alert" className="tv-error">
          {error}
        </p>
      )}
    </>
  )
}
