import React from 'react'
import Link from 'next/link'
import { GITHUB_URL } from '@/lib/site'
import { GitHubIcon } from './icons'

export function CommunityIntro() {
  return (
    <section id="community" className="tv-section" aria-labelledby="community-heading">
      <div className="tv-container tv-split">
        <div>
          <h2 id="community-heading" className="tv-h2">
            Self-host TeamVault Community Edition
          </h2>
          <p className="tv-lead">
            The code is on GitHub. Read it, change it, and run it for your own organization with your own storage. There
            is no user limit and no license fee for internal use.
          </p>
          <p className="tv-body tv-gap-top">
            It is source-available under the Business Source License 1.1, which is not an open source license: you may
            not sell TeamVault or host it for others without a commercial license.
          </p>
        </div>
        <div className="tv-split-actions">
          <Link href="/community" className="tv-btn tv-btn-primary tv-btn-lg">
            Explore Community Edition
          </Link>
          <a href={GITHUB_URL} className="tv-btn tv-btn-secondary tv-btn-lg">
            <GitHubIcon />
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
