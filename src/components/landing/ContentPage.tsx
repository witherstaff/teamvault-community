import React from 'react'
import Link from 'next/link'
import { TrialButton } from './TrialButton'

/** Shared building blocks for the pricing, solution and search landing pages. */

interface PageHeroProps {
  title: string
  lead: React.ReactNode
  actions?: React.ReactNode
  visual?: React.ReactNode
}

export function PageHero({ title, lead, actions, visual }: PageHeroProps) {
  return (
    <section className="tv-hero" aria-labelledby="page-heading">
      <div className={`tv-container ${visual ? 'tv-hero-grid' : ''}`}>
        <div className="tv-measure">
          <h1 id="page-heading" className="tv-h1">
            {title}
          </h1>
          <p className="tv-lead">{lead}</p>
          {actions !== null && (
            <div className="tv-hero-actions">
              {actions ?? (
                <>
                  <TrialButton />
                  <Link href="/community" className="tv-btn tv-btn-secondary tv-btn-lg">
                    Self-host Community Edition
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
        {visual}
      </div>
    </section>
  )
}

interface ContentSectionProps {
  title: string
  id?: string
  subtle?: boolean
  visual?: React.ReactNode
  /** Let tables and code use the full container width. */
  wide?: boolean
  children: React.ReactNode
}

export function ContentSection({ title, id, subtle, visual, wide, children }: ContentSectionProps) {
  return (
    <section id={id} className={`tv-section ${subtle ? 'tv-section-subtle' : ''}`}>
      <div className={`tv-container ${visual ? 'tv-cap-row' : ''}`}>
        <div className={`tv-prose ${wide || visual ? '' : 'tv-measure'}`}>
          <h2 className="tv-h2">{title}</h2>
          {children}
        </div>
        {visual}
      </div>
    </section>
  )
}

export function JsonLd({ data }: { data: object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replace(/</g, '\\u003c'),
      }}
    />
  )
}
