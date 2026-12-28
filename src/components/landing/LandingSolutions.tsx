import React from 'react'

interface SolutionItem {
  audience: string
  title: string
  description: string
  outcome: string
}

const SOLUTIONS: SolutionItem[] = [
  {
    audience: 'Managed Service Providers',
    title: 'Client documentation and runbooks without seat sprawl',
    description:
      'Give every client contact and technician scoped folder access to network diagrams, onboarding packets, and quarterly reports inside one predictable workspace.',
    outcome: 'Add unlimited client users without inflating your monthly SaaS margin.',
  },
  {
    audience: 'IT Managers & Directors',
    title: 'Centralized governance over internal and external file sharing',
    description:
      'Replace ad-hoc public links and shadow file-sharing accounts with Auth0-backed identity, country geofencing, 120-second expiring download URLs, and full event logs.',
    outcome: 'Instant revocation and auditable access across web and desktop.',
  },
  {
    audience: 'Digital & Creative Agencies',
    title: 'Client portals and deliverable handoffs at flat cost',
    description:
      'Organize client folders by group, keep external stakeholders read-only with per-user upload controls, and track exactly when final assets or proposals are downloaded.',
    outcome: 'Never pay per-seat fees just to invite a client review team.',
  },
  {
    audience: 'Engineering & Manufacturing',
    title: 'Controlled distribution of CAD specs, BOMs, and revisions',
    description:
      'Share technical packets with suppliers, machinists, and field contractors using watermarked PDFs, download caps, and version history up to 2 GB per file.',
    outcome: 'Trace every distributed revision back to the recipient who pulled it.',
  },
  {
    audience: 'External Document Distribution',
    title: 'Vendor, partner, and investor packets with accountability',
    description:
      'Distribute NDAs, compliance packets, pricing sheets, or due-diligence files with email/IP allowlists, automatic link expiry, and SHA-256 document verification.',
    outcome: 'Prove document authenticity and revoke access after the deal closes.',
  },
  {
    audience: 'Small & Mid-Sized Businesses',
    title: 'Predictable operating costs as your organization grows',
    description:
      'Give HR, finance, operations, and field staff one structured vault with Recycle Bin recovery, version history, and Windows/Linux desktop sync.',
    outcome: 'One flat storage tier from $25/month — no per-employee surprises.',
  },
]

export function LandingSolutions() {
  return (
    <section id="solutions" className="tv-section tv-section-subtle" aria-labelledby="solutions-heading">
      <div className="tv-container">
        <div className="tv-section-head">
          <span className="tv-eyebrow">Solutions</span>
          <h2 id="solutions-heading" className="tv-h2">
            Designed for businesses with more file recipients than administrators.
          </h2>
          <p className="tv-lead">
            Whenever a small internal team needs to publish and control files for a wider audience, flat-rate storage outperforms per-user licensing on both cost and governance.
          </p>
        </div>

        <div className="tv-solutions-grid">
          {SOLUTIONS.map((item) => (
            <article key={item.audience} className="tv-solution-card">
              <span className="tv-solution-tag">{item.audience}</span>
              <h3 className="tv-h3">{item.title}</h3>
              <p className="tv-body">{item.description}</p>
              <div className="tv-solution-outcome">{item.outcome}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
