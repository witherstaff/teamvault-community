'use client'

import React from 'react'
import { useUser } from '@auth0/nextjs-auth0/client'
import { startTrial, type TrialPlanId } from './start-trial'

interface TrialButtonProps {
  label?: string
  className?: string
  planId?: TrialPlanId
}

export function TrialButton({
  label = 'Start 14-day free trial',
  className = 'tv-btn tv-btn-primary tv-btn-lg',
  planId = 'team',
}: TrialButtonProps) {
  const { user } = useUser()

  if (user) {
    return (
      <a href="/vault" className={className}>
        Go to vault
      </a>
    )
  }

  return (
    <button type="button" onClick={() => startTrial(planId)} className={className}>
      {label}
    </button>
  )
}
