import React from 'react'
import Link from 'next/link'

export function CommunityArchitecture() {
  return (
    <section id="architecture" className="tv-section" aria-labelledby="arch-heading">
      <div className="tv-container">
        <div className="tv-section-head">
          <span className="tv-eyebrow">Self-hosted architecture</span>
          <h2 id="arch-heading" className="tv-h2">
            Run on your own infrastructure with any S3-compatible storage.
          </h2>
          <p className="tv-lead">
            TeamVault Community gives you full source visibility and storage ownership with unlimited users and no per-seat licensing.
          </p>
        </div>

        <div className="tv-arch-grid">
          <div className="tv-arch-card">
            <span className="tv-solution-tag">Storage</span>
            <h3 className="tv-h3" style={{ marginTop: '0.35rem' }}>Bring your own S3 backend</h3>
            <p className="tv-body">Connect any S3-compatible object store with zero vendor lock-in:</p>
            <ul>
              <li>Cloudflare R2</li>
              <li>Amazon S3 (AWS)</li>
              <li>Wasabi Hot Cloud Storage</li>
              <li>Backblaze B2 &amp; DigitalOcean Spaces</li>
              <li>Self-hosted MinIO &amp; Ceph RGW</li>
            </ul>
          </div>

          <div className="tv-arch-card">
            <span className="tv-solution-tag">Security</span>
            <h3 className="tv-h3" style={{ marginTop: '0.35rem' }}>Server-enforced access controls</h3>
            <p className="tv-body">Built for controlled internal and external document distribution:</p>
            <ul>
              <li>120-second expiring presigned download URLs</li>
              <li>Dynamic PDF cover-page watermarking</li>
              <li>Verified downloads with email &amp; IP allowlists</li>
              <li>Country-based geofencing &amp; bypass codes</li>
              <li>Centralized activity audit log</li>
            </ul>
          </div>

          <div className="tv-arch-card">
            <span className="tv-solution-tag">Desktop Sync</span>
            <h3 className="tv-h3" style={{ marginTop: '0.35rem' }}>TeamVault Drive client</h3>
            <p className="tv-body">Native desktop client built in Go with background sync:</p>
            <ul>
              <li>Windows installer (.msi)</li>
              <li>Linux native binary</li>
              <li>Bidirectional workspace folder sync</li>
              <li>PKCE OAuth authentication</li>
              <li>Same folder ACLs and audit logging</li>
            </ul>
          </div>
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link href="/tutorial" className="tv-btn tv-btn-secondary">
            Read the User Guide
          </Link>
          <a href="/auth/login?returnTo=/vault" className="tv-btn tv-btn-primary">
            Access Vault
          </a>
        </div>
      </div>
    </section>
  )
}
