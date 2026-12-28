import React from 'react'
import { TrialButton } from './TrialButton'
import { VaultWorkspacePreview } from './ProductPreview'

interface LandingHeroProps {
  isCommercial?: boolean
}

function CheckMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  )
}

export function LandingHero({ isCommercial = true }: LandingHeroProps) {
  return (
    <section className="tv-hero" aria-labelledby="hero-heading">
      <div className="tv-container tv-hero-grid">
        <div>
          <span className="tv-eyebrow">
            {isCommercial ? 'Flat-rate business file vault' : 'TeamVault Community Edition'}
          </span>
          <h1 id="hero-heading" className="tv-h1">
            {isCommercial
              ? 'Secure file distribution without per-user pricing.'
              : 'Self-hosted business file distribution for unlimited users.'}
          </h1>
          <p className="tv-lead">
            {isCommercial
              ? 'Built for organizations where a small team manages files and dozens or hundreds of employees, clients, contractors, and partners need controlled access. Pay for storage, not seats — starting at $25/month.'
              : 'Source-available, self-hosted file management on your own S3-compatible storage. Control folder access, watermark PDFs, and audit every download with no per-user licensing.'}
          </p>

          <div className="tv-hero-actions">
            <TrialButton
              isCommercial={isCommercial}
              label="Start 14-day free trial"
              className="tv-btn tv-btn-primary tv-btn-lg"
            />
            {isCommercial ? (
              <a href="#pricing" className="tv-btn tv-btn-secondary tv-btn-lg">
                View pricing
              </a>
            ) : (
              <a
                href="https://www.teamvault.cloud/"
                target="_blank"
                rel="noopener noreferrer"
                className="tv-btn tv-btn-secondary tv-btn-lg"
              >
                Explore TeamVault Cloud
              </a>
            )}
          </div>

          {isCommercial && (
            <p className="tv-hero-note">
              14-day free trial on Team ($25/mo), Pro ($99/mo), and Business ($199/mo). Cancel anytime before the trial ends.
            </p>
          )}

          <ul className="tv-hero-facts">
            <li>
              <CheckMark />
              <span>Unlimited users on every plan</span>
            </li>
            <li>
              <CheckMark />
              <span>Verified downloads &amp; PDF watermarking</span>
            </li>
            <li>
              <CheckMark />
              <span>Complete download audit trail</span>
            </li>
          </ul>
        </div>

        <div>
          <VaultWorkspacePreview />
        </div>
      </div>
    </section>
  )
}
