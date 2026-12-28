import React from 'react'
import Link from 'next/link'
import {
  VerifiedDownloadPreview,
  FolderAccessPreview,
  AuditLogPreview,
  DesktopAndHistoryPreview,
} from './ProductPreview'

interface LandingFeaturesProps {
  isCommercial?: boolean
}

function BulletIcon() {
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

export function LandingFeatures({ isCommercial = true }: LandingFeaturesProps) {
  return (
    <section id="capabilities" className="tv-section" aria-labelledby="capabilities-heading">
      <div className="tv-container">
        <div className="tv-section-head">
          <span className="tv-eyebrow">Product capabilities</span>
          <h2 id="capabilities-heading" className="tv-h2">
            Built for controlled distribution, not just file storage.
          </h2>
          <p className="tv-lead">
            Every workspace combines folder-level access control, verified external delivery, dynamic PDF watermarking, and a centralized audit log in one interface.
          </p>
        </div>

        <div className="tv-cap-list">
          {/* 1. Verified Downloads & Dynamic PDF Watermarking */}
          <div className="tv-cap-row">
            <div className="tv-cap-copy">
              <span className="tv-eyebrow">Verified Downloads</span>
              <h3 className="tv-h2" style={{ fontSize: '1.5rem' }}>
                Distribute sensitive PDFs with traceable watermarks and strict rules.
              </h3>
              <p className="tv-body">
                When you share contracts, drawings, or client packets from the Verified Downloads folder, you define exactly who can download the file, how many times, and for how long.
              </p>
              <ul className="tv-cap-bullets">
                <li>
                  <BulletIcon />
                  <span>Restrict access by recipient email allowlist, IP address allowlist, download count, and expiry window.</span>
                </li>
                <li>
                  <BulletIcon />
                  <span>Automatically prepend a cover page stamped with downloader email, IP, UTC timestamp, session ID, and SHA-256 fingerprint.</span>
                </li>
                <li>
                  <BulletIcon />
                  <span>Revoke any active distribution link in one click and verify document authenticity on the public <Link href="/verify" style={{ color: 'var(--tv-brand)', fontWeight: 500 }}>/verify</Link> page.</span>
                </li>
              </ul>
            </div>
            <div className="tv-cap-visual">
              <VerifiedDownloadPreview />
            </div>
          </div>

          {/* 2. Role-based & Folder-level Access Control */}
          <div className="tv-cap-row tv-cap-row-reverse">
            <div className="tv-cap-copy">
              <span className="tv-eyebrow">Access Control</span>
              <h3 className="tv-h2" style={{ fontSize: '1.5rem' }}>
                Organize users into groups and lock down folders without IT overhead.
              </h3>
              <p className="tv-body">
                Separate workspace administrators from everyday members and external recipients. Grant folder access to individuals or groups, and let permissions inherit cleanly down nested subfolders.
              </p>
              <ul className="tv-cap-bullets">
                <li>
                  <BulletIcon />
                  <span>Assign Admin or Member roles and toggle upload rights independently per user for true read-only distribution.</span>
                </li>
                <li>
                  <BulletIcon />
                  <span>Group users by department, client, or project so onboarding or offboarding takes seconds.</span>
                </li>
                <li>
                  <BulletIcon />
                  <span>Disable or remove a user once and immediately cut off web and desktop sync access across the workspace.</span>
                </li>
              </ul>
            </div>
            <div className="tv-cap-visual">
              <FolderAccessPreview />
            </div>
          </div>

          {/* 3. Audit & Accountability */}
          <div className="tv-cap-row">
            <div className="tv-cap-copy">
              <span className="tv-eyebrow">Download Auditing</span>
              <h3 className="tv-h2" style={{ fontSize: '1.5rem' }}>
                Know who accessed, downloaded, or changed every file.
              </h3>
              <p className="tv-body">
                TeamVault records authentication events, file views, downloads, uploads, permission updates, deletions, and geofence blocks in a searchable admin audit log.
              </p>
              <ul className="tv-cap-bullets">
                <li>
                  <BulletIcon />
                  <span>Every verified download requires recipient authentication, tying each file copy to a verified identity.</span>
                </li>
                <li>
                  <BulletIcon />
                  <span>Inspect event details including actor identity, IP address, country, browser/OS metadata, and desktop sync origin.</span>
                </li>
                <li>
                  <BulletIcon />
                  <span>Included on every plan — no enterprise add-on required to see who downloaded your documents.</span>
                </li>
              </ul>
            </div>
            <div className="tv-cap-visual">
              <AuditLogPreview />
            </div>
          </div>

          {/* 4. Desktop Integration, Versions & Recovery */}
          <div className="tv-cap-row tv-cap-row-reverse">
            <div className="tv-cap-copy">
              <span className="tv-eyebrow">Desktop Sync &amp; Recovery</span>
              <h3 className="tv-h2" style={{ fontSize: '1.5rem' }}>
                Work from local folders with version history and recycle bin protection.
              </h3>
              <p className="tv-body">
                Use the browser vault for fast distribution, or install TeamVault Drive on Windows and Linux to keep workspace folders synced locally with the same permissions and audit logging.
              </p>
              <ul className="tv-cap-bullets">
                <li>
                  <BulletIcon />
                  <span>Native TeamVault Drive desktop client for Windows (.msi) and Linux with PKCE OAuth sign-in.</span>
                </li>
                <li>
                  <BulletIcon />
                  <span>Automatic file version history on every overwrite, plus soft-delete Recycle Bin recovery (30 days to indefinite by plan).</span>
                </li>
                {isCommercial && (
                  <li>
                    <BulletIcon />
                    <span>Built-in Slack integration for sharing vault files, link previews, and admin activity alerts.</span>
                  </li>
                )}
              </ul>
            </div>
            <div className="tv-cap-visual">
              <DesktopAndHistoryPreview />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
