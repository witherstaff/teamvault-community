import React from 'react'
import Link from 'next/link'
import { TrialButton } from './TrialButton'
import { ProductShot } from './ProductShot'

export function LandingHero() {
  return (
    <section className="tv-hero" aria-labelledby="hero-heading">
      <div className="tv-container tv-hero-grid">
        <div>
          <h1 id="hero-heading" className="tv-h1">
            Secure file distribution without per-user pricing.
          </h1>
          <p className="tv-lead">
            TeamVault is for organizations where a few people manage files and many people need them: staff, clients,
            contractors and suppliers. Cloud plans start at $25 a month for 1 TB, with unlimited users. Prefer your own
            servers? Run the source-available Community Edition.
          </p>

          <div className="tv-hero-actions">
            <TrialButton />
            <Link href="/community" className="tv-btn tv-btn-secondary tv-btn-lg">
              Self-host Community Edition
            </Link>
          </div>

          <p className="tv-hero-note">
            Cloud trials ask for a card at checkout. You are charged when the 14 days end unless you cancel first.
          </p>
        </div>

        <ProductShot
          name="vault"
          caption="The file list, showing which shared PDFs are still available."
          priority
          sizes="(max-width: 1024px) 100vw, 620px"
        />
      </div>
    </section>
  )
}
