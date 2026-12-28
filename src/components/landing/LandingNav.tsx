'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useUser } from '@auth0/nextjs-auth0/client'
import { PendingRedirect } from './PendingRedirect'
import { startTrial } from './start-trial'

const NAV_LINKS = [
  { href: '/#product', label: 'Product' },
  { href: '/#solutions', label: 'Solutions' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/community', label: 'Community Edition' },
  { href: '/tutorial', label: 'Docs' },
]

export function LandingNav() {
  const { user } = useUser()
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMobileOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const links = (className: string) =>
    NAV_LINKS.map((link) => (
      <Link
        key={link.href}
        href={link.href}
        className={className}
        aria-current={pathname === link.href ? 'page' : undefined}
        onClick={() => setMobileOpen(false)}
      >
        {link.label}
      </Link>
    ))

  // Auth routes must be full page loads, so they use <a> rather than <Link>.
  const actions = user ? (
    <>
      <a href="/auth/logout" className="tv-btn tv-btn-ghost tv-btn-sm">
        Log out
      </a>
      <a href="/vault" className="tv-btn tv-btn-primary tv-btn-sm">
        Go to vault
      </a>
    </>
  ) : (
    <>
      <a href="/auth/login?returnTo=/vault" className="tv-btn tv-btn-ghost tv-btn-sm">
        Log in
      </a>
      <button type="button" onClick={() => startTrial()} className="tv-btn tv-btn-primary tv-btn-sm">
        Start free trial
      </button>
    </>
  )

  return (
    <>
      <PendingRedirect />
      <a href="#main-content" className="tv-skip-link">
        Skip to main content
      </a>
      <header className="tv-header">
        <div className="tv-container tv-nav-inner">
          <Link href="/" className="tv-brand-link" aria-label="TeamVault home">
            <Image
              src="/images/teamvault-shield-name.png"
              alt=""
              width={162}
              height={36}
              style={{ width: 'auto', height: 34 }}
              priority
            />
          </Link>

          <nav className="tv-nav-links" aria-label="Primary">
            {links('tv-nav-link')}
          </nav>

          <div className="tv-nav-actions">{actions}</div>

          <button
            ref={toggleRef}
            type="button"
            className="tv-mobile-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="tv-mobile-nav"
            onClick={() => setMobileOpen((open) => !open)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
              <path d={mobileOpen ? 'M5 5l10 10M15 5L5 15' : 'M3 6h14M3 10h14M3 14h14'} />
            </svg>
          </button>
        </div>

        <nav id="tv-mobile-nav" className="tv-mobile-menu" aria-label="Mobile" hidden={!mobileOpen}>
          <div className="tv-mobile-menu-list">{links('tv-mobile-menu-link')}</div>
          <div className="tv-mobile-menu-actions">{actions}</div>
        </nav>
      </header>
    </>
  )
}
