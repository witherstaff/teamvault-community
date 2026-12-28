import { LICENSE_URL, SUPPORT_EMAIL, pageMetadata } from '@/lib/site'
import { LegalPage, Tbc } from '../legal-page'

// Draft boilerplate. Remove noindex and add /terms to the sitemap once final text is approved.
export const metadata = pageMetadata({
  title: 'Terms of Service (draft) | TeamVault',
  description: 'Draft terms for the TeamVault Cloud service.',
  path: '/terms',
  noindex: true,
})

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <p>
        Effective date: <Tbc>date</Tbc>
      </p>
      <h2>1. About these terms</h2>
      <p>
        These terms cover your use of TeamVault Cloud and this website, provided by TeamVault, Inc. If you use the service
        for an organization, you confirm that you can accept these terms on its behalf.
      </p>
      <p>
        TeamVault Community Edition is software you run yourself. It is covered by its{' '}
        <a href={LICENSE_URL}>own license</a>, not by these terms.
      </p>
      <h2>2. Accounts</h2>
      <p>
        Keep your sign-in details secure and your account information accurate. Workspace administrators decide who can join
        a workspace and what they can access, and are responsible for activity in it.
      </p>
      <h2>3. Trials, fees and billing</h2>
      <p>
        Paid plans begin with a 14-day trial. Unless you cancel before the trial ends, your payment method is charged the
        monthly price shown at checkout, and again each month until you cancel. Payments are processed by Stripe. Taxes:{' '}
        <Tbc>tax treatment</Tbc>. Refunds: <Tbc>refund policy</Tbc>.
      </p>
      <h2>4. Plan limits</h2>
      <p>Each plan includes the storage, verified download allowance and recycle bin retention listed on the pricing page.</p>
      <h2>5. Your content</h2>
      <p>
        You keep all rights in the files you upload. You give us permission to store, copy and transmit them only as needed
        to provide the service. You are responsible for having the right to upload and share them.
      </p>
      <h2>6. Acceptable use</h2>
      <p>You may not use the service to:</p>
      <ul>
        <li>break the law or infringe anyone&rsquo;s rights</li>
        <li>store or distribute malware</li>
        <li>gain access to accounts, workspaces or systems without permission</li>
        <li>disrupt the service or work around its limits</li>
        <li>resell the service without our written agreement</li>
      </ul>
      <p>We may remove content or suspend access when needed to stop a breach of these rules.</p>
      <h2>7. Cancellation</h2>
      <p>
        You can cancel in the billing portal. When a subscription ends, the workspace stops accepting uploads. After that,
        files are kept for <Tbc>retention period after cancellation</Tbc>. Download anything you need before then.
      </p>
      <h2>8. Changes to the service</h2>
      <p>
        We may change the service or these terms. Notice of material changes: <Tbc>notice period and method</Tbc>.
      </p>
      <h2>9. Disclaimers and liability</h2>
      <p>
        <Tbc>warranty disclaimer, limitation of liability and indemnity, drafted by counsel</Tbc>
      </p>
      <h2>10. Governing law</h2>
      <p>
        <Tbc>governing law, venue and dispute process</Tbc>
      </p>
      <h2>11. Contact</h2>
      <p>
        Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. Postal address: <Tbc>registered address</Tbc>.
      </p>
    </LegalPage>
  )
}
