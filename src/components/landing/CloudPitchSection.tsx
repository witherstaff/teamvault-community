import React from 'react'

export function CloudPitchSection() {
  return (
    <section className="tv-section" aria-labelledby="cloud-pitch-heading">
      <div className="tv-container">
        <div className="tv-selfhost-bar">
          <div style={{ maxWidth: 640 }}>
            <span className="tv-eyebrow">Managed service</span>
            <h2 id="cloud-pitch-heading" className="tv-h2" style={{ fontSize: '1.5rem' }}>
              Want TeamVault without managing infrastructure?
            </h2>
            <p className="tv-body">
              TeamVault Cloud provides managed hosting, storage, updates, Stripe billing, and Slack integration — starting at $25/month with unlimited users.
            </p>
          </div>
          <a
            href="https://www.teamvault.cloud"
            target="_blank"
            rel="noopener noreferrer"
            className="tv-btn tv-btn-primary"
          >
            Visit TeamVault Cloud
          </a>
        </div>
      </div>
    </section>
  )
}
