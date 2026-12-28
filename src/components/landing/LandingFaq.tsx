import React from 'react'
import { COMMERCIAL_FAQ_ITEMS, COMMUNITY_FAQ_ITEMS } from './faq-data'

interface LandingFaqProps {
  isCommercial?: boolean
}

export function LandingFaq({ isCommercial = true }: LandingFaqProps) {
  const items = isCommercial ? COMMERCIAL_FAQ_ITEMS : COMMUNITY_FAQ_ITEMS

  return (
    <section id="faq" className="tv-section" aria-labelledby="faq-heading">
      <div className="tv-container">
        <div className="tv-section-head tv-section-head-center">
          <span className="tv-eyebrow">Frequently asked questions</span>
          <h2 id="faq-heading" className="tv-h2">
            Straight answers before you start a trial.
          </h2>
        </div>

        <div className="tv-faq-list">
          {items.map((item, idx) => (
            <details key={item.question} className="tv-faq-item" open={idx === 0}>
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
