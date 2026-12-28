import React from 'react'
import Link from 'next/link'

interface Row {
  label: string
  cloud: string
  community: string
  /** Shown in the shorter homepage version. */
  summary?: boolean
}

/**
 * Every row is checked against the code, LICENSE or install guide. Backup and
 * support rows deliberately make no service-level promise: none is confirmed.
 */
const ROWS: Row[] = [
  {
    label: 'Price',
    cloud: 'From $25 a month, by storage',
    community: 'No license fee for internal use. You pay for your own hosting, storage, database and staff time.',
    summary: true,
  },
  { label: 'Users', cloud: 'Unlimited', community: 'Unlimited', summary: true },
  {
    label: 'Infrastructure',
    cloud: 'Owned and run by TeamVault',
    community: 'Yours, on accounts and servers you control',
    summary: true,
  },
  {
    label: 'Setup',
    cloud: 'Sign up and choose a plan',
    community: 'Deploy a Node.js app and connect Auth0, Supabase and an S3-compatible bucket',
    summary: true,
  },
  {
    label: 'Updates',
    cloud: 'Applied by TeamVault',
    community: 'You pull new versions and apply any database changes',
    summary: true,
  },
  {
    label: 'Backups',
    cloud: 'TeamVault runs the database and storage. Ask us about current backup arrangements.',
    community: 'You back up the database, bucket and configuration',
  },
  { label: 'Support', cloud: 'Email', community: 'GitHub issues, best effort' },
  {
    label: 'Features',
    cloud: 'Everything in Community, plus Slack integration, the Agent API and self-service billing',
    community:
      'File vault, folder permissions, verified downloads, watermarking, audit log, version history and desktop sync',
    summary: true,
  },
  {
    label: 'Storage',
    cloud: '1 TB, 5 TB or 8 TB by plan. Larger by arrangement.',
    community: 'Limited by your bucket. New workspaces start with a 1 TB quota that your server administrator can change.',
  },
  {
    label: 'Recycle bin',
    cloud: '30, 90 or 365 days by plan',
    community: '30 days by default, changed by your server administrator. You schedule the cleanup job.',
  },
  {
    label: 'License',
    cloud: 'Subscription',
    community: 'Business Source License 1.1. Each release becomes Apache 2.0 after four years.',
    summary: true,
  },
]

export function ComparisonTable({ full = false }: { full?: boolean }) {
  const rows = full ? ROWS : ROWS.filter((row) => row.summary)
  return (
    <div className="tv-table-wrap" role="region" aria-label="TeamVault Cloud and Community Edition comparison" tabIndex={0}>
      <table className="tv-table tv-table-stack">
        <caption>TeamVault Cloud and Community Edition</caption>
        <thead>
          <tr>
            <th scope="col">
              <span className="tv-sr-only">Topic</span>
            </th>
            <th scope="col">TeamVault Cloud</th>
            <th scope="col">Community Edition</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td data-label="Cloud">{row.cloud}</td>
              <td data-label="Community">{row.community}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function DeploymentComparison() {
  return (
    <section id="deployment" className="tv-section" aria-labelledby="deployment-heading">
      <div className="tv-container">
        <div className="tv-section-head">
          <h2 id="deployment-heading" className="tv-h2">
            Your infrastructure or ours
          </h2>
          <p className="tv-lead">
            Both editions share the same file vault. The choice is who runs it. If you have someone to look after a
            server, a database and backups, Community Edition gives you full control. If you don&rsquo;t, we run it for
            you.
          </p>
        </div>
        <ComparisonTable />
        <p className="tv-after-table">
          <Link href="/community#compare">See the full comparison</Link>
        </p>
      </div>
    </section>
  )
}
