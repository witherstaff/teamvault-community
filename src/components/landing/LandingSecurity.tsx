import React from 'react'
import Link from 'next/link'

const CONTROLS = [
  {
    title: 'Named accounts',
    body: 'People sign in through Auth0. TeamVault Drive uses the same sign-in and never stores a password.',
  },
  {
    title: 'Checks on every request',
    body: 'The server checks workspace membership and folder access each time, so removing access takes effect on the next request.',
  },
  {
    title: 'Links that expire in two minutes',
    body: 'Storage is private. Each download uses a signed link that stops working after 120 seconds.',
  },
  {
    title: 'Encryption',
    body: 'Traffic uses TLS. On TeamVault Cloud, files are stored in Cloudflare R2, which encrypts them at rest.',
  },
  {
    title: 'Country rules',
    body: 'Limit the countries the web vault can be opened from. Travelers can be allowed through with a five-minute emailed code.',
  },
  {
    title: 'Tamper check',
    body: 'Compare a watermarked PDF with its recorded checksum. The file is hashed in your browser and never uploaded.',
  },
]

export function LandingSecurity() {
  return (
    <section id="security" className="tv-section tv-section-subtle" aria-labelledby="security-heading">
      <div className="tv-container">
        <div className="tv-section-head">
          <h2 id="security-heading" className="tv-h2">
            How access is controlled
          </h2>
          <p className="tv-lead">
            The Community Edition source is public, so your team can read how these controls work.
          </p>
        </div>
        <div className="tv-spec-grid">
          {CONTROLS.map((item) => (
            <div key={item.title} className="tv-spec-item">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
        <p className="tv-after-table">
          <Link href="/verify">Verify a downloaded PDF</Link>
        </p>
      </div>
    </section>
  )
}
