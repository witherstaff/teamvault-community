import React from 'react'
import type { FaqItem } from './faq-data'

interface LandingFaqProps {
  items: FaqItem[]
  heading?: string
  subtle?: boolean
}

export function LandingFaq({ items, heading = 'Common questions', subtle = false }: LandingFaqProps) {
  return (
    <section id="faq" className={`tv-section ${subtle ? 'tv-section-subtle' : ''}`} aria-labelledby="faq-heading">
      <div className="tv-container tv-faq-grid">
        <h2 id="faq-heading" className="tv-h2">
          {heading}
        </h2>
        <div className="tv-faq-list">
          {items.map((item) => (
            <details key={item.question} className="tv-faq-item">
              <summary>
                <span>{item.question}</span>
                <svg
                  className="tv-faq-chevron"
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  aria-hidden="true"
                >
                  <path d="M5 7.5L10 12.5L15 7.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <p className="tv-faq-answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
