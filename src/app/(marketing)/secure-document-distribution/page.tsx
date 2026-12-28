import Link from 'next/link'
import { pageMetadata } from '@/lib/site'
import { ContentSection, PageHero } from '@/components/landing/ContentPage'
import { LandingCta } from '@/components/landing/LandingCta'
import { ProductShot } from '@/components/landing/ProductShot'

export const metadata = pageMetadata({
  title: 'Secure Document Distribution for Business | TeamVault',
  description:
    'Send PDFs to named recipients with expiry dates, download limits, IP rules and a personal watermark page. See who downloaded each file and revoke access at any time.',
  path: '/secure-document-distribution',
})

export default function SecureDistributionPage() {
  return (
    <>
      <PageHero
        title="Secure document distribution you can account for"
        lead="An email attachment is out of your hands once it is sent. TeamVault sends a link instead. The recipient signs in, your rules are checked, and the download is recorded."
        visual={<ProductShot name="link" caption="Rules for one shared PDF." className="tv-shot-narrow" priority sizes="(max-width: 520px) 100vw, 440px" />}
      />
      <ContentSection title="How a verified download works" subtle>
        <ol>
          <li>Add a PDF to the Verified Downloads folder in your workspace.</li>
          <li>Set the rules: allowed email addresses, allowed IP addresses, expiry and number of downloads.</li>
          <li>Copy the link and send it however you normally would.</li>
          <li>The recipient signs in. If any rule fails, the download is refused and the attempt is logged.</li>
          <li>If the rules pass, they get the file, with a watermark page if you turned that on.</li>
        </ol>
        <p>Recipients need to sign in, but they do not need to join your workspace.</p>
      </ContentSection>
      <ContentSection
        title="A cover page that names the recipient"
        visual={<ProductShot name="cover" caption="Watermark page added to a PDF." className="tv-shot-page" sizes="380px" />}
      >
        <p>
          Watermarking adds one page to the front of the PDF. It shows who downloaded the copy, when, from which IP
          address, and a checksum of the original file. Your original is not changed.
        </p>
        <p>
          If a copy turns up somewhere it should not, the page tells you whose it was. Someone could delete the page with
          a PDF editor, but the file would then fail the <Link href="/verify">public checksum check</Link>, and your log
          would still list everyone who took a copy.
        </p>
        <p>Watermarking does not stop screenshots or onward sharing. No download tool can.</p>
      </ContentSection>
      <ContentSection title="Sharing inside a workspace" subtle visual={<ProductShot name="access" caption="Folder access for one client." />}>
        <p>
          For people you work with regularly, invite them to the workspace and give them folders. They can hold any file
          type, not only PDFs. Access is set by person or by group and carries down to subfolders. A folder with no rules is
          open to every member, so set rules on client folders first.
        </p>
      </ContentSection>
      <ContentSection title="What it suits">
        <ul>
          <li>Contracts and proposals sent to a short list of people</li>
          <li>Price lists that should stop working when the next one comes out</li>
          <li>Technical packs for suppliers</li>
          <li>Policies and reports where you need proof of who received a copy</li>
        </ul>
        <p>
          TeamVault does not collect electronic signatures or edit documents in the browser. If you need those, use it
          alongside a tool that does.
        </p>
      </ContentSection>
      <LandingCta heading="Send your first verified download" />
    </>
  )
}
