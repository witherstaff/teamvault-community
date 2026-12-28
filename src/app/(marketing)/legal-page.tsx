import React from 'react'

/** Marks a detail that only TeamVault, Inc. or its lawyer can supply. */
export function Tbc({ children }: { children: React.ReactNode }) {
  return <mark className="tv-tbc">[To be confirmed: {children}]</mark>
}

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="tv-section" aria-labelledby="legal-heading">
      <div className="tv-container">
        <div className="tv-prose tv-measure">
          <h1 id="legal-heading" className="tv-h1">
            {title}
          </h1>
          <p className="tv-notice">
            <strong>Draft for legal review.</strong> This is placeholder text and is not yet in effect.
          </p>
          {children}
        </div>
      </div>
    </section>
  )
}
