import Link from 'next/link'
import { GITHUB_URL, pageMetadata } from '@/lib/site'
import { ContentSection, PageHero } from '@/components/landing/ContentPage'
import { LandingCta } from '@/components/landing/LandingCta'
import { GitHubIcon } from '@/components/landing/icons'

export const metadata = pageMetadata({
  title: 'Self-Hosted File Sharing and Document Management | TeamVault',
  description:
    'What to consider before self-hosting business file sharing: where data lives, what you maintain, and how TeamVault Community Edition handles files, sign-in and storage.',
  path: '/self-hosted-file-sharing',
})

export default function SelfHostedPage() {
  return (
    <>
      <PageHero
        title="Self-hosted file sharing for businesses"
        lead="Hosting your own file sharing gives you control over where documents are stored and who can reach the servers. It also makes you responsible for keeping it running. Here is how that works with TeamVault."
        actions={
          <>
            <Link href="/community" className="tv-btn tv-btn-primary tv-btn-lg">
              Explore Community Edition
            </Link>
            <a href={GITHUB_URL} className="tv-btn tv-btn-secondary tv-btn-lg">
              <GitHubIcon />
              View on GitHub
            </a>
          </>
        }
      />
      <ContentSection title="Where your data goes" subtle>
        <p>TeamVault Community Edition separates the parts, so you can decide where each one lives.</p>
        <dl className="tv-def-list tv-def-list-tight">
          <div>
            <dt>Files</dt>
            <dd>
              In your S3-compatible bucket. Browsers upload and download directly to it with short-lived links. Use MinIO or
              Ceph to keep files on your own hardware.
            </dd>
          </div>
          <div>
            <dt>Records</dt>
            <dd>Users, permissions, file names and logs are in your Supabase database, hosted or self-hosted.</dd>
          </div>
          <div>
            <dt>Sign-in</dt>
            <dd>Handled by your Auth0 tenant. This is an external service, so a fully offline install is not possible today.</dd>
          </div>
          <div>
            <dt>Sign-in locations</dt>
            <dd>
              IP addresses are looked up with ipapi.co to show approximate locations in the audit log and apply country
              rules.
            </dd>
          </div>
        </dl>
      </ContentSection>
      <ContentSection title="Document management features">
        <ul>
          <li>Folders with access by person or group, inherited by subfolders</li>
          <li>Version history when a file is replaced, and a recycle bin for deletions</li>
          <li>Search by file name</li>
          <li>PDF distribution with expiry, download limits and watermarks</li>
          <li>An audit log of sign-ins, file activity and permission changes</li>
        </ul>
        <p>It does not include document editing, approval workflows, optical character recognition or full-text search.</p>
      </ContentSection>
      <ContentSection title="What you take on" subtle>
        <ul>
          <li>Deploying new versions and applying database changes</li>
          <li>Backing up the database and bucket, and testing that you can restore them</li>
          <li>Scheduling the recycle bin cleanup job</li>
          <li>Monitoring, certificates and access to the server itself</li>
          <li>Paying for hosting, storage and any service that outgrows its free tier</li>
        </ul>
        <p>
          If that is more than you want to own, TeamVault Cloud runs the same file vault for you.{' '}
          <Link href="/community#compare">Compare the two</Link>.
        </p>
      </ContentSection>
      <ContentSection title="License">
        <p>
          Community Edition is source-available under the Business Source License 1.1. Use inside your own organization
          carries no license fee. Hosting it for other companies needs a commercial license.{' '}
          <Link href="/community#license">Read the license summary</Link>.
        </p>
      </ContentSection>
      <LandingCta heading="Run it yourself, or have us run it" />
    </>
  )
}
