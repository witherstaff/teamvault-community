import React from 'react'
import Link from 'next/link'

interface LandingSecurityProps {
  isCommercial?: boolean
}

export function LandingSecurity({ isCommercial = true }: LandingSecurityProps) {
  return (
    <section id="security" className="tv-section tv-section-subtle" aria-labelledby="security-heading">
      <div className="tv-container">
        <div className="tv-section-head">
          <span className="tv-eyebrow">Security &amp; access management</span>
          <h2 id="security-heading" className="tv-h2">
            Technical controls you can inspect and verify.
          </h2>
          <p className="tv-lead">
            TeamVault enforces authentication, short-lived transfer URLs, and server-side access checks on every request — without relying on obscure links.
          </p>
        </div>

        <div className="tv-spec-grid">
          <div className="tv-spec-item">
            <h3>Short-lived presigned delivery</h3>
            <p>
              Files are never exposed via permanent public URLs. Download links expire automatically after 120 seconds, and upload URLs expire after 15 minutes.
            </p>
          </div>

          <div className="tv-spec-item">
            <h3>Encrypted transport &amp; object storage</h3>
            <p>
              {isCommercial
                ? 'All traffic is protected with TLS in transit. Files are stored behind unguessable object keys on encrypted S3-compatible object storage (Cloudflare R2 on TeamVault Cloud).'
                : 'All traffic is protected with TLS in transit. Files are stored behind unguessable object keys on your own S3-compatible storage (Cloudflare R2, AWS S3, Wasabi, Backblaze B2, or MinIO).'}
            </p>
          </div>

          <div className="tv-spec-item">
            <h3>Identity-backed authentication</h3>
            <p>
              Web sessions use Auth0 authentication, and TeamVault Drive uses PKCE OAuth tokens rather than stored passwords. Verified download recipients authenticate before receiving a file.
            </p>
          </div>

          <div className="tv-spec-item">
            <h3>Dynamic PDF cover-page watermarking</h3>
            <p>
              Watermarked PDFs receive a prepended cover page stamped with downloader email, IP address, UTC timestamp, session ID, and SHA-256 file fingerprint.
            </p>
          </div>

          <div className="tv-spec-item">
            <h3>Country-level geofencing</h3>
            <p>
              Restrict workspace access to approved countries. Authorized users traveling outside allowed regions can request a time-limited, 5-minute emailed bypass code.
            </p>
          </div>

          <div className="tv-spec-item">
            <h3>Instant revocation &amp; recovery</h3>
            <p>
              Disable a user, remove group membership, or revoke a verified download link from the admin console. Soft-deleted files remain recoverable in the Recycle Bin according to plan retention.
            </p>
          </div>
        </div>

        <div className="tv-verify-bar">
          <div>
            <h3 className="tv-h3" style={{ marginBottom: '0.2rem' }}>
              Verify a downloaded document&apos;s authenticity
            </h3>
            <p className="tv-body" style={{ fontSize: '0.875rem' }}>
              Anyone with a watermarked TeamVault PDF can check its SHA-256 fingerprint against the original download record.
            </p>
          </div>
          <Link href="/verify" className="tv-btn tv-btn-secondary tv-btn-sm">
            Open verification tool
          </Link>
        </div>
      </div>
    </section>
  )
}
