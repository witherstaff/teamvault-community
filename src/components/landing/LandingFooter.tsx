import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { GITHUB_URL, INSTALL_URL, ISSUES_URL, LICENSE_URL, SALES_EMAIL, SUPPORT_EMAIL } from '@/lib/site'

const COLUMNS = [
  {
    heading: 'Product',
    links: [
      { href: '/#product', label: 'Capabilities' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/secure-document-distribution', label: 'Document distribution' },
      { href: '/file-sharing-without-per-user-pricing', label: 'Flat-rate file sharing' },
      { href: '/solutions/msp', label: 'For MSPs' },
      { href: '/solutions/engineering', label: 'For engineering' },
    ],
  },
  {
    heading: 'Community Edition',
    links: [
      { href: '/community', label: 'Overview' },
      { href: '/self-hosted-file-sharing', label: 'Self-hosted file sharing' },
      { href: GITHUB_URL, label: 'GitHub repository' },
      { href: INSTALL_URL, label: 'Installation guide' },
      { href: LICENSE_URL, label: 'License (BSL 1.1)' },
      { href: ISSUES_URL, label: 'Report an issue' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { href: '/tutorial', label: 'User guide' },
      { href: '/verify', label: 'Verify a download' },
      { href: '/agent', label: 'Agent API' },
      { href: '/Downloads/teamvault-drive.msi', label: 'Drive for Windows' },
      { href: '/Downloads/teamvault-drive-linux', label: 'Drive for Linux' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { href: `mailto:${SALES_EMAIL}`, label: 'Contact sales' },
      { href: `mailto:${SUPPORT_EMAIL}`, label: 'Email support' },
      { href: '/terms', label: 'Terms' },
      { href: '/privacy', label: 'Privacy' },
    ],
  },
]

function FooterLink({ href, label }: { href: string; label: string }) {
  if (href.startsWith('/Downloads/')) {
    return (
      <a href={href} download>
        {label}
      </a>
    )
  }
  return href.startsWith('/') ? (
    <Link href={href} prefetch={false}>
      {label}
    </Link>
  ) : (
    <a href={href}>{label}</a>
  )
}

export function LandingFooter() {
  return (
    <footer className="tv-footer">
      <div className="tv-container">
        <div className="tv-footer-grid">
          <div className="tv-footer-brand">
            <Link href="/" className="tv-brand-link" aria-label="TeamVault home">
              <Image
                src="/images/teamvault-shield-name.png"
                alt=""
                width={150}
                height={34}
                style={{ width: 'auto', height: 32 }}
              />
            </Link>
            <p>Business file management and distribution. Pay for storage, not people.</p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading} className="tv-footer-col">
              <h2>{col.heading}</h2>
              <ul>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <FooterLink {...link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="tv-footer-bottom">
          <span>&copy; {new Date().getFullYear()} TeamVault, Inc.</span>
        </div>
      </div>
    </footer>
  )
}
