import { SUPPORT_EMAIL, pageMetadata } from '@/lib/site'
import { LegalPage, Tbc } from '../legal-page'

// Draft boilerplate. The data and provider lists reflect the code as of December 2026.
export const metadata = pageMetadata({
  title: 'Privacy Policy (draft) | TeamVault',
  description: 'Draft privacy policy for teamvault.cloud and TeamVault Cloud.',
  path: '/privacy',
  noindex: true,
})

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        Effective date: <Tbc>date</Tbc>
      </p>
      <h2>1. Scope</h2>
      <p>
        This policy covers teamvault.cloud and TeamVault Cloud, run by TeamVault, Inc. If your organization runs Community
        Edition itself, that organization controls your data and its own policy applies.
      </p>
      <h2>2. Information we handle</h2>
      <ul>
        <li>
          <strong>Account details:</strong> name, email address and sign-in provider.
        </li>
        <li>
          <strong>Workspace content:</strong> files, file names, folders, groups and permissions.
        </li>
        <li>
          <strong>Activity records:</strong> sign-ins, file activity and permission changes, with time, IP address, browser
          and approximate location.
        </li>
        <li>
          <strong>Verified downloads:</strong> the recipient&rsquo;s email address, IP address and download time. With
          watermarking on, these also appear on a cover page in the downloaded file.
        </li>
        <li>
          <strong>Billing details:</strong> subscription status and customer reference. Stripe collects card details; we do
          not store card numbers.
        </li>
      </ul>
      <h2>3. How we use it</h2>
      <p>
        To provide and secure the service, give workspace administrators their audit records, handle billing, reply to
        support requests and meet legal obligations. Legal bases, where required: <Tbc>legal bases</Tbc>.
      </p>
      <h2>4. Who can see it</h2>
      <p>
        Workspace administrators can see activity in their workspace, including downloads by people outside it. We also use
        these providers:
      </p>
      <ul>
        <li>Auth0 for sign-in</li>
        <li>Supabase for the database</li>
        <li>Cloudflare R2 for file storage</li>
        <li>Vercel for hosting</li>
        <li>Stripe for payments</li>
        <li>Resend for email</li>
        <li>ipapi.co for approximate location from IP address</li>
        <li>Google Fonts for website fonts</li>
        <li>Slack, if a workspace administrator connects it</li>
      </ul>
      <p>
        <Tbc>complete provider list, processing locations and data processing agreements</Tbc>
      </p>
      <h2>5. Cookies and browser storage</h2>
      <p>
        We use cookies to keep you signed in, record a new sign-in once, and remember a passed country check. We use browser
        storage for your theme and to continue to the page or trial you chose. Analytics or advertising cookies:{' '}
        <Tbc>confirm none are used</Tbc>.
      </p>
      <h2>6. How long we keep it</h2>
      <p>
        Deleted files stay in the recycle bin for the period set by the plan. Other retention periods:{' '}
        <Tbc>accounts, logs, backups and canceled workspaces</Tbc>.
      </p>
      <h2>7. Your rights</h2>
      <p>
        You can ask to see, correct or delete your personal information by emailing{' '}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. If your data is in an organization&rsquo;s workspace, we may
        refer you to its administrator. Region-specific rights: <Tbc>GDPR, UK and US state terms</Tbc>.
      </p>
      <h2>8. Contact</h2>
      <p>
        Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. Postal address: <Tbc>registered address</Tbc>.
      </p>
    </LegalPage>
  )
}
