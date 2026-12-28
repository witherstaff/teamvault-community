import React from 'react'
import Link from 'next/link'
import { TrialButton } from './TrialButton'

interface LandingCtaProps {
  heading?: string
  body?: string
}

export function LandingCta({
  heading = 'Host it with us, or run it yourself',
  body = 'Start a 14-day Cloud trial, or read what it takes to run Community Edition on your own infrastructure.',
}: LandingCtaProps) {
  return (
    <section className="tv-cta-band" aria-labelledby="cta-heading">
      <div className="tv-container tv-cta-inner">
        <div>
          <h2 id="cta-heading">{heading}</h2>
          <p>{body}</p>
        </div>
        <div className="tv-cta-actions">
          <TrialButton className="tv-btn tv-btn-on-dark tv-btn-lg" />
          <Link href="/community" className="tv-btn tv-btn-outline-dark tv-btn-lg">
            Self-host Community Edition
          </Link>
        </div>
      </div>
    </section>
  )
}
