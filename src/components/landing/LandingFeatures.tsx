import React from 'react'
import Link from 'next/link'
import { ProductShot } from './ProductShot'

export function LandingFeatures() {
  return (
    <section id="product" className="tv-section" aria-labelledby="product-heading">
      <div className="tv-container">
        <div className="tv-section-head">
          <h2 id="product-heading" className="tv-h2">
            Decide who gets each file, then see what happened to it.
          </h2>
        </div>

        <div className="tv-cap-list">
          <div className="tv-cap-row">
            <div>
              <h3 className="tv-h3-lg">Send PDFs with limits attached</h3>
              <p className="tv-body">
                Put a PDF in the Verified Downloads folder and set the terms: which email addresses may open it, from
                which IP addresses, how many times, and until when. Recipients sign in before the download starts, and
                you can revoke the link at any point.
              </p>
              <p className="tv-body">
                Turn on watermarking and each copy gets a cover page naming the person who downloaded it, with the time,
                IP address and a SHA-256 checksum. Anyone holding the file can{' '}
                <Link href="/verify">check that it is unaltered</Link>.
              </p>
            </div>
            <ProductShot name="link" caption="Rules for one shared PDF." className="tv-shot-narrow" sizes="(max-width: 520px) 100vw, 440px" />
          </div>

          <div className="tv-cap-row tv-cap-row-reverse">
            <div>
              <h3 className="tv-h3-lg">Give each group its own folders</h3>
              <p className="tv-body">
                Limit a folder to named people or groups, and its subfolders follow. Uploading is a separate switch for
                each person, so clients and contractors can read without being able to add or replace files.
              </p>
              <p className="tv-body">
                When someone leaves, disable their account once. Their next request is refused, in the browser and in the
                desktop app.
              </p>
            </div>
            <ProductShot name="access" caption="Folder access for one client." />
          </div>

          <div className="tv-cap-row">
            <div>
              <h3 className="tv-h3-lg">Answer &ldquo;who downloaded this?&rdquo;</h3>
              <p className="tv-body">
                The audit log records sign-ins, uploads, downloads, deletions, permission changes and blocked attempts,
                with the person, time and IP address. It is part of every plan and of Community Edition.
              </p>
            </div>
            <ProductShot name="audit" caption="The workspace audit log." />
          </div>

          <div className="tv-cap-pair">
            <div>
              <h3 className="tv-h3-lg">Work from a normal folder</h3>
              <p className="tv-body">
                TeamVault Drive keeps a local folder in sync with a workspace under the same folder permissions. It runs
                on <a href="/Downloads/teamvault-drive.msi" download>Windows</a> and{' '}
                <a href="/Downloads/teamvault-drive-linux" download>Linux</a>. On a Mac, use the browser.
              </p>
            </div>
            <div>
              <h3 className="tv-h3-lg">Undo mistakes</h3>
              <p className="tv-body">
                Replacing a file keeps the earlier version. Deleted files wait in the recycle bin for 30 days on Team, 90
                on Pro and 365 on Business before they are removed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
