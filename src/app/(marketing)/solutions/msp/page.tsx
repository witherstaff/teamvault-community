import Link from 'next/link'
import { LICENSING_EMAIL, SALES_EMAIL, pageMetadata } from '@/lib/site'
import { ContentSection, PageHero } from '@/components/landing/ContentPage'
import { LandingCta } from '@/components/landing/LandingCta'
import { ProductShot } from '@/components/landing/ProductShot'
import { TrialButton } from '@/components/landing/TrialButton'

export const metadata = pageMetadata({
  title: 'Client Document Sharing for MSPs | TeamVault',
  description:
    'Share runbooks, network documentation and reports with every client contact. One flat price, separate folders per client, and a log of who opened what.',
  path: '/solutions/msp',
})

export default function MspPage() {
  return (
    <>
      <PageHero
        title="Client documentation, without a license for every contact"
        lead="Each client has a handful of people who need their network diagrams, onboarding packs and monthly reports. TeamVault lets you give all of them an account for one flat monthly price."
        actions={
          <>
            <TrialButton />
            <Link href="/pricing" className="tv-btn tv-btn-secondary tv-btn-lg">
              See plans
            </Link>
          </>
        }
        visual={<ProductShot name="access" caption="Folder access for one client." priority />}
      />
      <ContentSection title="Keeping clients apart" subtle>
        <p>
          Create a top-level folder and a group for each client, then limit the folder to that group. Client contacts see
          only their own folder, and new subfolders follow the same rule. Leave uploading switched off for contacts who
          only need to read.
        </p>
        <p>
          Set the group before you add files. A folder with no access rules is visible to every member of the workspace.
        </p>
        <p>
          For clients who need complete separation, use a second workspace. Each Cloud workspace has its own plan, users
          and audit log.
        </p>
      </ContentSection>
      <ContentSection title="When a client&rsquo;s staff change">
        <p>
          Disable the account and access ends on the next request, including in TeamVault Drive. The audit log keeps that
          person&rsquo;s history, so you can still answer questions about what they downloaded.
        </p>
      </ContentSection>
      <ContentSection title="Can we host Community Edition for clients?" subtle>
        <p>
          Not under the standard license. You can run Community Edition for your own company, but hosting it for clients or
          selling it needs a commercial license. Email <a href={`mailto:${LICENSING_EMAIL}`}>{LICENSING_EMAIL}</a> to ask
          about one.
        </p>
        <p>A client can also run Community Edition themselves, for their own internal use.</p>
      </ContentSection>
      <ContentSection title="Working with us">
        <p>
          We do not have a partner program today. If you would like to offer TeamVault to your clients, tell us how you
          would want it to work at <a href={`mailto:${SALES_EMAIL}`}>{SALES_EMAIL}</a>.
        </p>
      </ContentSection>
      <LandingCta heading="Set up your first client folder" />
    </>
  )
}
