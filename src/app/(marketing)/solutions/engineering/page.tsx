import Link from 'next/link'
import { pageMetadata } from '@/lib/site'
import { ContentSection, PageHero } from '@/components/landing/ContentPage'
import { LandingCta } from '@/components/landing/LandingCta'
import { ProductShot } from '@/components/landing/ProductShot'

export const metadata = pageMetadata({
  title: 'Drawing and Specification Distribution for Engineering | TeamVault',
  description:
    'Issue drawings and specifications to suppliers, machine shops and field crews. Revoke old revisions, and see who downloaded each one.',
  path: '/solutions/engineering',
})

export default function EngineeringPage() {
  return (
    <>
      <PageHero
        title="Get the right revision to every supplier"
        lead="When a drawing changes, you need to withdraw the old one and know who already has it. TeamVault issues PDF drawings with a download record for each recipient, and does not charge you per supplier."
        visual={
          <ProductShot
            name="vault"
            caption="Issued PDFs, including one revoked and one at its download limit."
            priority
            sizes="(max-width: 1024px) 100vw, 620px"
          />
        }
      />
      <ContentSection title="Issuing a new revision" subtle>
        <ol>
          <li>Upload the new PDF to the Verified Downloads folder and send its link to the suppliers on the job.</li>
          <li>Revoke the previous revision. Its link stops working straight away.</li>
          <li>Check the verified download log to see who took the old revision, and contact them.</li>
        </ol>
        <p>
          Revoking a link cannot recall a copy that someone has already saved. The log tells you which suppliers to call.
        </p>
      </ContentSection>
      <ContentSection
        title="Identify a print on the shop floor"
        visual={<ProductShot name="cover" caption="Watermark page added to a PDF." className="tv-shot-page" sizes="380px" />}
      >
        <p>
          With watermarking on, each PDF starts with a page showing the file name, who downloaded it and when. If the file
          is still in digital form, its checksum can be{' '}
          <Link href="/verify">compared with the download record</Link> to confirm nothing was changed.
        </p>
      </ContentSection>
      <ContentSection title="CAD and other working files" subtle>
        <p>
          Store any file type in the workspace, up to 2 GB per file on default settings. Give project engineers upload
          rights, and give fabricators read-only access to the folders for their job. TeamVault Drive syncs those folders
          on Windows and Linux.
        </p>
        <p>
          Expiry, download limits and watermarks apply to PDFs only. TeamVault does not preview CAD models or manage check-in
          and check-out, so it works alongside a PDM system. It is not a replacement for one.
        </p>
      </ContentSection>
      <LandingCta heading="Issue your next drawing with a record" />
    </>
  )
}
