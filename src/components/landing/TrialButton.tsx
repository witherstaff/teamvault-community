'use client'

import React from 'react'
import { useUser } from '@auth0/nextjs-auth0/client'

interface TrialButtonProps {
  isCommercial?: boolean
  label?: string
  className?: string
}

export function TrialButton({
  isCommercial = true,
  label = 'Start 14-day free trial',
  className = 'tv-btn tv-btn-primary tv-btn-lg',
}: TrialButtonProps) {
  const { user } = useUser()

  if (user) {
    return (
      <a href="/vault" className={className}>
        Go to Vault
      </a>
    )
  }

  if (!isCommercial) {
    return (
      <a href="/auth/login?returnTo=/vault" className={className}>
        Access Vault
      </a>
    )
  }

  const handleStartTrial = () => {
    try {
      localStorage.setItem('tv_trial_intent', '1')
    } catch {
      // ignore storage errors in private browsing
    }
    window.location.href = '/auth/login?returnTo=/vault&screen_hint=signup'
  }

  return (
    <button type="button" onClick={handleStartTrial} className={className}>
      {label}
    </button>
  )
}
