import React from 'react'
import { LandingNav } from './LandingNav'
import { LandingFooter } from './LandingFooter'

export function MarketingShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="tv-marketing">
      <LandingNav />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <LandingFooter />
    </div>
  )
}
