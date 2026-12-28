'use client'

import { useEffect } from 'react'
import { useUser } from '@auth0/nextjs-auth0/client'

/** Restores a deep link saved before an Auth0 login that returned to the site root. */
export function PendingRedirect() {
  const { user, isLoading } = useUser()

  useEffect(() => {
    if (isLoading || !user) return
    try {
      const pending = localStorage.getItem('tv_pending_redirect')
      if (pending && pending.startsWith('/') && !pending.startsWith('//')) {
        localStorage.removeItem('tv_pending_redirect')
        window.location.href = pending
      }
    } catch {
      // Storage can be unavailable in private browsing
    }
  }, [user, isLoading])

  return null
}
