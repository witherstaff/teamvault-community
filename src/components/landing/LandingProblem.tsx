import React from 'react'
import { CostCalculator } from './CostCalculator'

interface LandingProblemProps {
  isCommercial?: boolean
}

export function LandingProblem({ isCommercial = true }: LandingProblemProps) {
  return (
    <section id="why-flat-rate" className="tv-section tv-section-subtle" aria-labelledby="problem-heading">
      <div className="tv-container tv-problem-grid">
        <div>
          <span className="tv-eyebrow">The per-user licensing problem</span>
          <h2 id="problem-heading" className="tv-h2">
            Stop paying full seat licenses for people who only download files.
          </h2>
          <p className="tv-lead">
            Most cloud storage platforms charge per user. That model breaks down as soon as a few administrators need to distribute files to field staff, external clients, subcontractors, or business partners.
          </p>

          <ul className="tv-problem-points">
            <li>
              <strong>Your headcount fluctuates; your storage bill shouldn&apos;t.</strong>
              <span>
                Adding seasonal contractors, client reviewers, or partner contacts to a seat-based platform multiplies your monthly spend — even when those accounts only read two PDFs a quarter.
              </span>
            </li>
            <li>
              <strong>Workarounds create security blind spots.</strong>
              <span>
                To avoid extra seat fees, teams fall back on shared logins, email attachments, or public links that cannot be audited or revoked cleanly.
              </span>
            </li>
            <li>
              <strong>Flat-rate storage keeps identity and cost aligned.</strong>
              <span>
                {isCommercial
                  ? 'With TeamVault, every person gets their own authenticated account, folder permissions, and audit trail — while your invoice stays tied to storage capacity.'
                  : 'With TeamVault Community, every person gets an authenticated account, folder permissions, and audit trail on your own infrastructure with zero seat fees.'}
              </span>
            </li>
          </ul>
        </div>

        <div>
          <CostCalculator />
        </div>
      </div>
    </section>
  )
}
