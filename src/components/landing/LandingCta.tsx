import React from 'react'
import Link from 'next/link'
import { TrialButton } from './TrialButton'

interface LandingCtaProps {
  isCommercial?: boolean
}

export function LandingCta({ isCommercial = true }: LandingCtaProps) {
  return (
    <section className="tv-cta-band" aria-labelledby="cta-heading">
      <div className="tv-container tv-cta-inner">
        <div>
          <h2 id="cta-heading">
            {isCommercial
              ? 'Move off per-user file storage in minutes.'
              : 'Deploy a private file vault on your own infrastructure.'}
          </h2>
          <p>
            {isCommercial
              ? 'Start a 14-day free trial with unlimited users, folder permissions, PDF watermarking, and full download auditing — from $25/month.'
              : 'Run TeamVault Community with any S3-compatible storage backend, or switch to TeamVault Cloud when you want managed hosting.'}
          </p>
        </div>

        <div className="tv-cta-actions">
          <TrialButton
            isCommercial={isCommercial}
            label="Start 14-day free trial"
            className="tv-btn tv-btn-on-dark tv-btn-lg"
          />
          <Link href="/tutorial" className="tv-btn tv-btn-outline-dark tv-btn-lg">
            Read user guide
          </Link>
        </div>
      </div>
    </section>
  )
}
