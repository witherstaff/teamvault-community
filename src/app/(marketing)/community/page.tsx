import {
  DEPLOYMENT_URL,
  GITHUB_URL,
  INSTALL_URL,
  ISSUES_URL,
  LICENSE_URL,
  LICENSING_EMAIL,
  SITE_URL,
  pageMetadata,
} from '@/lib/site'
import { ContentSection, JsonLd, PageHero } from '@/components/landing/ContentPage'
import { ComparisonTable } from '@/components/landing/DeploymentComparison'
import { LandingFaq } from '@/components/landing/LandingFaq'
import { ProductShot } from '@/components/landing/ProductShot'
import { TrialButton } from '@/components/landing/TrialButton'
import { GitHubIcon } from '@/components/landing/icons'
import { COMMUNITY_FAQ, faqSchema } from '@/components/landing/faq-data'

export const metadata = pageMetadata({
  title: 'TeamVault Community Edition: Self-Hosted File Vault',
  description:
    'Run TeamVault on your own infrastructure with any S3-compatible storage. Source-available under BSL 1.1, no user limit, no license fee for internal use.',
  path: '/community',
})

const REQUIREMENTS = [
  { term: 'Runtime', detail: 'Node.js 20.9 or later. Node 22 LTS, 2 vCPU and 2 to 4 GB of memory are recommended.' },
  { term: 'Database', detail: 'A Supabase project (PostgreSQL), hosted or self-hosted.' },
  {
    term: 'File storage',
    detail:
      'An S3-compatible bucket: Cloudflare R2, Amazon S3, Backblaze B2, Wasabi, Google Cloud Storage, DigitalOcean Spaces, IBM Cloud, MinIO or Ceph.',
  },
  { term: 'Sign-in', detail: 'An Auth0 tenant.' },
  { term: 'Email', detail: 'A Resend account for invitations and country-rule codes. Optional.' },
  { term: 'Address', detail: 'A domain with HTTPS.' },
]

export default function CommunityPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            '@type': 'SoftwareApplication',
            name: 'TeamVault Community Edition',
            url: `${SITE_URL}/community`,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Node.js server; web, Windows and Linux clients',
            description: 'Self-hosted, source-available file vault for S3-compatible storage.',
            license: LICENSE_URL,
          },
          faqSchema(COMMUNITY_FAQ),
        ]}
      />
      <PageHero
        title="TeamVault Community Edition"
        lead="A file vault you host yourself, for sharing documents with any number of people. Your files stay in your own S3-compatible storage. The source is on GitHub, and there is no license fee for internal use."
        actions={
          <>
            <a href={GITHUB_URL} className="tv-btn tv-btn-primary tv-btn-lg">
              <GitHubIcon />
              View on GitHub
            </a>
            <a href={INSTALL_URL} className="tv-btn tv-btn-secondary tv-btn-lg">
              Read the install guide
            </a>
          </>
        }
        visual={
          <ProductShot
            name="vault"
            caption="Community Edition file list."
            priority
            sizes="(max-width: 1024px) 100vw, 620px"
          />
        }
      />

      <ContentSection title="What you get" subtle>
        <ul>
          <li>Unlimited users, with groups and folder-level access</li>
          <li>Verified downloads for PDFs, with recipient, IP, expiry and count limits</li>
          <li>PDF watermark cover pages and a public checksum page</li>
          <li>Audit log, version history and recycle bin</li>
          <li>Country rules for the web vault</li>
          <li>TeamVault Drive sync for Windows and Linux</li>
          <li>An administrator console for workspaces, quotas and configuration checks</li>
        </ul>
        <p>
          Slack integration, the Agent API and Stripe billing are part of TeamVault Cloud and are not in this repository.
        </p>
      </ContentSection>

      <ContentSection title="What you need to run it" id="requirements">
        <dl className="tv-def-list tv-def-list-tight">
          {REQUIREMENTS.map((r) => (
            <div key={r.term}>
              <dt>{r.term}</dt>
              <dd>{r.detail}</dd>
            </div>
          ))}
        </dl>
        <p>
          Several of these services have free tiers that are enough for an evaluation. For production, budget for
          storage, hosting and the time to maintain it.
        </p>
      </ContentSection>

      <ContentSection title="Install" id="install" subtle>
        <ol className="tv-steps">
          <li>
            <p>Clone the repository and install its packages.</p>
            <pre tabIndex={0} aria-label="Commands to clone and install">
              <code>{`git clone ${GITHUB_URL}.git
cd teamvault-community
npm install
cp .env.example .env.local`}</code>
            </pre>
          </li>
          <li>
            <p>
              Create the Auth0 application, Supabase project and storage bucket, then add their keys to{' '}
              <code>.env.local</code>.
            </p>
          </li>
          <li>
            <p>
              Run <code>src/db/schema.community.sql</code> in the Supabase SQL editor, then set the bucket&rsquo;s CORS
              rules.
            </p>
            <pre tabIndex={0} aria-label="Command to set storage CORS rules">
              <code>npx -y tsx scripts/set-storage-cors.ts</code>
            </pre>
          </li>
          <li>
            <p>
              Start the app and open <code>/install-check</code>, which reports missing or incorrect settings. Turn that
              page off before you go live.
            </p>
            <pre tabIndex={0} aria-label="Command to start the development server">
              <code>npm run dev</code>
            </pre>
          </li>
        </ol>
        <p>
          The <a href={INSTALL_URL}>installation guide</a> covers each service in detail. The{' '}
          <a href={DEPLOYMENT_URL}>deployment guide</a> has examples for Docker, Nginx, Vercel and a Linux server.
        </p>
      </ContentSection>

      <ContentSection title="License" id="license">
        <p>
          Community Edition is source-available under the <a href={LICENSE_URL}>Business Source License 1.1</a>. It is
          not an open source license. This is a summary; the license itself is what applies.
        </p>
        <div className="tv-two-col">
          <div>
            <h3 className="tv-h3">You can</h3>
            <ul>
              <li>Run it inside your business</li>
              <li>Read and modify the source</li>
              <li>Evaluate and test it</li>
              <li>Share unmodified copies noncommercially</li>
            </ul>
          </div>
          <div>
            <h3 className="tv-h3">You need a commercial license to</h3>
            <ul>
              <li>Sell or resell it</li>
              <li>Host it for clients or other third parties</li>
              <li>Build it into a commercial product</li>
              <li>Offer a service that competes with TeamVault</li>
            </ul>
          </div>
        </div>
        <p>
          Four years after each release, that release changes to the Apache License 2.0. For a commercial license, or if
          you are unsure whether your use is covered, email{' '}
          <a href={`mailto:${LICENSING_EMAIL}`}>{LICENSING_EMAIL}</a>.
        </p>
      </ContentSection>

      <ContentSection title="Compare with TeamVault Cloud" id="compare" subtle wide>
        <ComparisonTable full />
        <div className="tv-hero-actions">
          <TrialButton label="Try TeamVault Cloud" className="tv-btn tv-btn-primary" />
          <a href={INSTALL_URL} className="tv-btn tv-btn-secondary">
            Install Community Edition
          </a>
        </div>
      </ContentSection>

      <ContentSection title="Report a problem or contribute" id="contribute">
        <p>
          Use <a href={ISSUES_URL}>GitHub issues</a> for bugs and feature requests. Pull requests are welcome and are
          covered by the <a href={`${GITHUB_URL}/blob/main/CLA.md`}>contributor license agreement</a>. Please report
          security problems privately, as described in the{' '}
          <a href={`${GITHUB_URL}/blob/main/docs/SECURITY.md`}>security policy</a>.
        </p>
      </ContentSection>

      <LandingFaq items={COMMUNITY_FAQ} heading="Self-hosting questions" subtle />
    </>
  )
}
