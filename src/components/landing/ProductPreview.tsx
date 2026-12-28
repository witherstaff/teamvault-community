import React from 'react'

function FolderGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 20 20" fill="#1D4ED8" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M2 6a2 2 0 012-2h4l2 2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
    </svg>
  )
}

function FileGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 20 20" fill="#64748B" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path
        fillRule="evenodd"
        d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
        clipRule="evenodd"
      />
    </svg>
  )
}

/**
 * Hero UI Preview — modeled on VaultTopBar.tsx + FileList.tsx + VaultLayout sidebar.
 */
export function VaultWorkspacePreview() {
  return (
    <div
      className="tv-ui-frame"
      role="img"
      aria-label="TeamVault workspace interface showing sidebar navigation, storage usage meter, folder hierarchy, and files with Verified Downloads status"
    >
      <div className="tv-ui-chrome" aria-hidden="true">
        <span className="tv-ui-dots">
          <span />
          <span />
          <span />
        </span>
        <span className="tv-ui-url">teamvault.cloud/vault/northstar-engineering</span>
        <span className="tv-ui-pill tv-ui-pill-green">142 users · Flat rate</span>
      </div>

      <div className="tv-ui-shell" aria-hidden="true">
        <div className="tv-ui-sidebar">
          <div className="tv-ui-sidebar-brand">
            <span className="tv-ui-sidebar-mark">TV</span>
            <span>Northstar Eng.</span>
          </div>
          <div className="tv-ui-sidebar-label">Workspace</div>
          <div className="tv-ui-sidebar-item active">Vault Files</div>
          <div className="tv-ui-sidebar-item">Verified Downloads</div>
          <div className="tv-ui-sidebar-item">Recycle Bin</div>
          <div className="tv-ui-sidebar-label">Administration</div>
          <div className="tv-ui-sidebar-item">Users &amp; Groups</div>
          <div className="tv-ui-sidebar-item">Folder Access</div>
          <div className="tv-ui-sidebar-item">Audit Log</div>
          <div className="tv-ui-sidebar-item">Verified Log</div>
        </div>

        <div className="tv-ui-main">
          <div className="tv-ui-topbar">
            <div className="tv-ui-breadcrumb">
              <span>Vault /</span> Verified Downloads
            </div>
            <div className="tv-ui-quota">
              <span>312.4 GB / 1 TB</span>
              <span className="tv-ui-quota-bar">
                <div style={{ width: '31%' }} />
              </span>
            </div>
          </div>

          <table className="tv-ui-table">
            <thead>
              <tr>
                <th>Name</th>
                <th className="tv-ui-hide-sm">Size</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="tv-ui-name">
                    <FolderGlyph />
                    <span>Client Deliverables</span>
                  </div>
                </td>
                <td className="tv-ui-hide-sm">—</td>
                <td>
                  <span className="tv-ui-pill tv-ui-pill-slate">Group ACL</span>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="tv-ui-name">
                    <FolderGlyph />
                    <span>CAD Specs &amp; Drawings</span>
                  </div>
                </td>
                <td className="tv-ui-hide-sm">—</td>
                <td>
                  <span className="tv-ui-pill tv-ui-pill-slate">3 groups</span>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="tv-ui-name">
                    <FileGlyph />
                    <span>MSA-Vendor-2026.pdf</span>
                  </div>
                </td>
                <td className="tv-ui-hide-sm">4.2 MB</td>
                <td>
                  <span className="tv-ui-pill tv-ui-pill-green">Watermarked · 2/5</span>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="tv-ui-name">
                    <FileGlyph />
                    <span>Q4-Security-Packet.pdf</span>
                  </div>
                </td>
                <td className="tv-ui-hide-sm">11.8 MB</td>
                <td>
                  <span className="tv-ui-pill tv-ui-pill-blue">IP + Email Locked</span>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="tv-ui-name">
                    <FileGlyph />
                    <span>Plant-Floor-Rev4.pdf</span>
                  </div>
                </td>
                <td className="tv-ui-hide-sm">28.4 MB</td>
                <td>
                  <span className="tv-ui-pill tv-ui-pill-amber">Expires in 48h</span>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="tv-ui-name">
                    <FileGlyph />
                    <span>Legacy-Quote-v1.pdf</span>
                  </div>
                </td>
                <td className="tv-ui-hide-sm">1.9 MB</td>
                <td>
                  <span className="tv-ui-pill tv-ui-pill-red">Revoked</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="tv-ui-caption" aria-hidden="true">
        <span>Sample workspace view · 120-second expiring download tokens</span>
        <span style={{ fontFamily: 'var(--font-mono, monospace)' }}>Team Plan · $25/mo</span>
      </div>
    </div>
  )
}

/**
 * Capability 1 Preview — modeled on LinkOptionsModal.tsx + pdf-watermark.ts fields.
 */
export function VerifiedDownloadPreview() {
  return (
    <div
      className="tv-ui-frame"
      role="img"
      aria-label="Verified Downloads Link Options dialog showing expiry duration, max downloads, allowed emails, allowed IPs, and dynamic PDF watermarking enabled"
    >
      <div className="tv-ui-chrome" aria-hidden="true">
        <span style={{ fontWeight: 600, color: 'var(--tv-ink)' }}>Link Options</span>
        <span className="tv-ui-url">MSA-Vendor-2026.pdf · Verified Downloads</span>
      </div>

      <div className="tv-ui-panel-body" aria-hidden="true">
        <div>
          <span className="tv-ui-field-label">Expiry Duration</span>
          <div className="tv-ui-field-row">
            <div className="tv-ui-field-box">7 Days</div>
            <div className="tv-ui-field-box">0 Hours</div>
            <div className="tv-ui-field-box">0 Mins</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          <div>
            <span className="tv-ui-field-label">Max Downloads</span>
            <div className="tv-ui-field-box">5 downloads</div>
          </div>
          <div>
            <span className="tv-ui-field-label">PDF Watermark Cover Page</span>
            <div className="tv-ui-field-box" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Enabled</span>
              <span className="tv-ui-pill tv-ui-pill-green">SHA-256 stamped</span>
            </div>
          </div>
        </div>

        <div>
          <span className="tv-ui-field-label">Allowed Emails</span>
          <div className="tv-ui-field-box" style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.75rem' }}>
            counsel@partnercorp.com, procurement@partnercorp.com
          </div>
        </div>

        <div>
          <span className="tv-ui-field-label">Allowed IPs (optional)</span>
          <div className="tv-ui-field-box" style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.75rem' }}>
            198.51.100.24
          </div>
        </div>

        <div
          style={{
            padding: '0.65rem 0.75rem',
            background: '#0F172A',
            color: '#E2E8F0',
            borderRadius: 6,
            fontSize: '0.73rem',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.35rem 0.75rem',
          }}
        >
          <div>
            <span style={{ color: '#94A3B8' }}>Watermark stamps:</span> Recipient email, IP, UTC timestamp
          </div>
          <div style={{ fontFamily: 'var(--font-mono, monospace)', color: '#93C5FD' }}>
            SHA-256 · Verifiable at /verify
          </div>
        </div>
      </div>

      <div className="tv-ui-caption" aria-hidden="true">
        <span>Recipients authenticate before download</span>
        <span>One-click revocation</span>
      </div>
    </div>
  )
}

/**
 * Capability 2 Preview — modeled on FolderAccessTab.tsx.
 */
export function FolderAccessPreview() {
  return (
    <div
      className="tv-ui-frame"
      role="img"
      aria-label="Folder Access administration panel showing folder selection, allowed groups, allowed individual users, and downward permission inheritance"
    >
      <div className="tv-ui-chrome" aria-hidden="true">
        <span style={{ fontWeight: 600, color: 'var(--tv-ink)' }}>Set Folder Access</span>
        <span className="tv-ui-pill tv-ui-pill-blue">Inherits to subfolders</span>
      </div>

      <div className="tv-ui-panel-body" aria-hidden="true">
        <div>
          <span className="tv-ui-field-label">Folder</span>
          <div className="tv-ui-field-box" style={{ fontWeight: 500 }}>
            / Client Deliverables / Meridian Manufacturing
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
            <span className="tv-ui-field-label" style={{ margin: 0 }}>Allowed Groups</span>
            <span className="tv-ui-pill tv-ui-pill-slate">2 groups</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <div className="tv-ui-list-row">
              <span style={{ fontWeight: 500 }}>Project Engineers</span>
              <span className="tv-ui-pill tv-ui-pill-green">Upload enabled</span>
            </div>
            <div className="tv-ui-list-row">
              <span style={{ fontWeight: 500 }}>Meridian External Reviewers</span>
              <span className="tv-ui-pill tv-ui-pill-slate">Read-only</span>
            </div>
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
            <span className="tv-ui-field-label" style={{ margin: 0 }}>Allowed Users</span>
            <span className="tv-ui-pill tv-ui-pill-slate">1 user</span>
          </div>
          <div className="tv-ui-list-row">
            <span>
              <strong>Jordan Patel</strong>{' '}
              <span style={{ color: 'var(--tv-ink-muted)' }}>(j.patel@meridian-mfg.com)</span>
            </span>
            <span className="tv-ui-pill tv-ui-pill-slate">Member</span>
          </div>
        </div>
      </div>

      <div className="tv-ui-caption" aria-hidden="true">
        <span>Per-user upload toggle · Admin &amp; Member roles</span>
        <span>Instant access revocation</span>
      </div>
    </div>
  )
}

/**
 * Capability 3 Preview — modeled on AuditLogTab.tsx.
 */
export function AuditLogPreview() {
  return (
    <div
      className="tv-ui-frame"
      role="img"
      aria-label="Audit Log table showing timestamps, actions including verified download, folder access change, desktop sync upload, and geofence block, with result badges and actor identities"
    >
      <div className="tv-ui-chrome" aria-hidden="true">
        <span style={{ fontWeight: 600, color: 'var(--tv-ink)' }}>Audit Log</span>
        <span style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.72rem' }}>4,218 events</span>
      </div>

      <table className="tv-ui-table" aria-hidden="true">
        <thead>
          <tr>
            <th>Time</th>
            <th>Action</th>
            <th>Result</th>
            <th>Actor</th>
            <th className="tv-ui-hide-sm">Object / Detail</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.72rem', whiteSpace: 'nowrap' }}>
              14:22:08
            </td>
            <td style={{ fontWeight: 500, color: 'var(--tv-ink)' }}>FILE_DOWNLOADED</td>
            <td>
              <span className="tv-ui-pill tv-ui-pill-green">allowed</span>
            </td>
            <td>counsel@partnercorp.com</td>
            <td className="tv-ui-hide-sm">MSA-Vendor-2026.pdf</td>
          </tr>
          <tr>
            <td style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.72rem', whiteSpace: 'nowrap' }}>
              14:15:41
            </td>
            <td style={{ fontWeight: 500, color: 'var(--tv-ink)' }}>
              FILE_UPLOADED{' '}
              <span className="tv-ui-pill tv-ui-pill-blue" style={{ marginLeft: 4 }}>Desktop App</span>
            </td>
            <td>
              <span className="tv-ui-pill tv-ui-pill-green">allowed</span>
            </td>
            <td>r.chen@northstar.io</td>
            <td className="tv-ui-hide-sm">CAD Specs / Rev4.pdf</td>
          </tr>
          <tr>
            <td style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.72rem', whiteSpace: 'nowrap' }}>
              13:58:19
            </td>
            <td style={{ fontWeight: 500, color: 'var(--tv-ink)' }}>FOLDER_ACCESS_CHANGED</td>
            <td>
              <span className="tv-ui-pill tv-ui-pill-green">allowed</span>
            </td>
            <td>m.davis@northstar.io</td>
            <td className="tv-ui-hide-sm">Meridian Manufacturing</td>
          </tr>
          <tr>
            <td style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.72rem', whiteSpace: 'nowrap' }}>
              13:40:02
            </td>
            <td style={{ fontWeight: 500, color: 'var(--tv-ink)' }}>GEO_BLOCK</td>
            <td>
              <span className="tv-ui-pill tv-ui-pill-red">denied</span>
            </td>
            <td>contractor@ext-firm.net</td>
            <td className="tv-ui-hide-sm">Country outside allowlist</td>
          </tr>
          <tr>
            <td style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.72rem', whiteSpace: 'nowrap' }}>
              12:11:55
            </td>
            <td style={{ fontWeight: 500, color: 'var(--tv-ink)' }}>AUTH_LOGIN</td>
            <td>
              <span className="tv-ui-pill tv-ui-pill-green">allowed</span>
            </td>
            <td>j.patel@meridian-mfg.com</td>
            <td className="tv-ui-hide-sm">US · Auth0 SSO</td>
          </tr>
        </tbody>
      </table>

      <div className="tv-ui-caption" aria-hidden="true">
        <span>Click any event for IP, browser, OS, and session metadata</span>
        <span>Included on all plans</span>
      </div>
    </div>
  )
}

/**
 * Capability 4 Preview — Desktop sync (Windows & Linux) + File Version History.
 */
export function DesktopAndHistoryPreview() {
  return (
    <div
      className="tv-ui-frame"
      role="img"
      aria-label="TeamVault Drive desktop sync status for Windows and Linux alongside file version history with one-click restore"
    >
      <div className="tv-ui-chrome" aria-hidden="true">
        <span style={{ fontWeight: 600, color: 'var(--tv-ink)' }}>TeamVault Drive &amp; Version History</span>
        <span className="tv-ui-pill tv-ui-pill-green">Synced</span>
      </div>

      <div className="tv-ui-panel-body" aria-hidden="true">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0.65rem 0.75rem',
            background: '#F8FAFC',
            border: '1px solid var(--tv-border)',
            borderRadius: 6,
          }}
        >
          <div>
            <div style={{ fontWeight: 600, color: 'var(--tv-ink)' }}>TeamVault Drive — Local Sync</div>
            <div style={{ fontSize: '0.74rem', color: 'var(--tv-ink-muted)' }}>
              C:\Users\rchen\TeamVault\Northstar · Windows &amp; Linux
            </div>
          </div>
          <span className="tv-ui-pill tv-ui-pill-blue">PKCE OAuth</span>
        </div>

        <div>
          <span className="tv-ui-field-label">Version History — Plant-Floor-Rev4.pdf</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <div className="tv-ui-list-row">
              <div>
                <strong>v4 (Current)</strong>{' '}
                <span style={{ color: 'var(--tv-ink-muted)' }}>· 28.4 MB · r.chen@northstar.io</span>
              </div>
              <span className="tv-ui-pill tv-ui-pill-green">Active</span>
            </div>
            <div className="tv-ui-list-row">
              <div>
                <strong>v3</strong>{' '}
                <span style={{ color: 'var(--tv-ink-muted)' }}>· 27.9 MB · r.chen@northstar.io</span>
              </div>
              <span className="tv-ui-pill tv-ui-pill-slate">Restore</span>
            </div>
            <div className="tv-ui-list-row">
              <div>
                <strong>v2</strong>{' '}
                <span style={{ color: 'var(--tv-ink-muted)' }}>· 26.1 MB · m.davis@northstar.io</span>
              </div>
              <span className="tv-ui-pill tv-ui-pill-slate">Restore</span>
            </div>
          </div>
        </div>
      </div>

      <div className="tv-ui-caption" aria-hidden="true">
        <span>Soft-delete Recycle Bin: 30 days to indefinite by plan</span>
        <span>Up to 2 GB per file</span>
      </div>
    </div>
  )
}
