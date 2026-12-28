'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useUser } from '@auth0/nextjs-auth0/client'

interface LandingNavProps {
  isCommercial?: boolean
}

export function LandingNav({ isCommercial = true }: LandingNavProps) {
  const { user, isLoading } = useUser()
  const [downloadsOpen, setDownloadsOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Preserve deep-link redirect after Auth0 login
  useEffect(() => {
    if (isLoading || !user) return
    try {
      const pending = localStorage.getItem('tv_pending_redirect')
      if (pending && pending.startsWith('/') && !pending.startsWith('//')) {
        localStorage.removeItem('tv_pending_redirect')
        window.location.href = pending
      }
    } catch {
      // ignore
    }
  }, [user, isLoading])

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDownloadsOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDownloadsOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const startTrial = () => {
    try {
      localStorage.setItem('tv_trial_intent', '1')
    } catch {
      // ignore
    }
    window.location.href = '/auth/login?returnTo=/vault&screen_hint=signup'
  }

  return (
    <>
      <a href="#main-content" className="tv-skip-link">
        Skip to main content
      </a>
      <header className="tv-header">
        <div className="tv-container tv-nav-inner">
          <Link href="/" className="tv-brand-link" aria-label="TeamVault home">
            <Image
              src="/images/teamvault-shield-name.png"
              alt="TeamVault"
              width={162}
              height={36}
              style={{ width: 'auto', height: 34 }}
              priority
            />
          </Link>

          <nav className="tv-nav-links" aria-label="Primary navigation">
            <a href="#capabilities" className="tv-nav-link">
              Product
            </a>
            <a href="#solutions" className="tv-nav-link">
              Solutions
            </a>
            {isCommercial ? (
              <a href="#pricing" className="tv-nav-link">
                Pricing
              </a>
            ) : (
              <a href="#architecture" className="tv-nav-link">
                Architecture
              </a>
            )}
            <a href="#security" className="tv-nav-link">
              Security
            </a>
            <Link href="/tutorial" className="tv-nav-link">
              Docs
            </Link>

            <div className="tv-dropdown" ref={dropdownRef}>
              <button
                type="button"
                className="tv-nav-link"
                aria-expanded={downloadsOpen}
                aria-haspopup="menu"
                onClick={() => setDownloadsOpen((open) => !open)}
              >
                Downloads
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  aria-hidden="true"
                >
                  <path d="M3 4.5L6 7.5L9 4.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {downloadsOpen && (
                <div className="tv-dropdown-menu" role="menu" aria-label="Desktop downloads">
                  <a
                    href="/Downloads/teamvault-drive.msi"
                    download="teamvault-drive.msi"
                    className="tv-dropdown-item"
                    role="menuitem"
                    onClick={() => setDownloadsOpen(false)}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                      style={{ flexShrink: 0, marginTop: 2, color: 'var(--tv-brand)' }}
                    >
                      <path
                        fillRule="evenodd"
                        d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>
                      <span className="tv-dropdown-item-title">TeamVault Drive (Windows)</span>
                      <span className="tv-dropdown-item-sub">Windows installer (.msi)</span>
                    </span>
                  </a>
                  <a
                    href="/Downloads/teamvault-drive-linux"
                    download="teamvault-drive-linux"
                    className="tv-dropdown-item"
                    role="menuitem"
                    onClick={() => setDownloadsOpen(false)}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                      style={{ flexShrink: 0, marginTop: 2, color: 'var(--tv-brand)' }}
                    >
                      <path
                        fillRule="evenodd"
                        d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>
                      <span className="tv-dropdown-item-title">TeamVault Drive (Linux)</span>
                      <span className="tv-dropdown-item-sub">Linux executable binary</span>
                    </span>
                  </a>
                </div>
              )}
            </div>
          </nav>

          <div className="tv-nav-actions">
            {user ? (
              <>
                <a href="/auth/logout" className="tv-btn tv-btn-ghost tv-btn-sm">
                  Log out
                </a>
                <a href="/vault" className="tv-btn tv-btn-primary tv-btn-sm">
                  Go to Vault
                </a>
              </>
            ) : (
              <>
                <a href="/auth/login?returnTo=/vault" className="tv-btn tv-btn-ghost tv-btn-sm">
                  Log in
                </a>
                {isCommercial ? (
                  <button
                    type="button"
                    onClick={startTrial}
                    className="tv-btn tv-btn-primary tv-btn-sm"
                  >
                    Start free trial
                  </button>
                ) : (
                  <a href="/auth/login?returnTo=/vault" className="tv-btn tv-btn-primary tv-btn-sm">
                    Access Vault
                  </a>
                )}
              </>
            )}
          </div>

          <button
            type="button"
            className="tv-mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="tv-mobile-nav"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <path d="M3 6h14M3 10h14M3 14h14" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>

        {mobileOpen && (
          <nav id="tv-mobile-nav" className="tv-mobile-menu" aria-label="Mobile navigation">
            <div className="tv-mobile-menu-list">
              <a href="#capabilities" className="tv-mobile-menu-link" onClick={() => setMobileOpen(false)}>
                Product
              </a>
              <a href="#solutions" className="tv-mobile-menu-link" onClick={() => setMobileOpen(false)}>
                Solutions
              </a>
              {isCommercial ? (
                <a href="#pricing" className="tv-mobile-menu-link" onClick={() => setMobileOpen(false)}>
                  Pricing
                </a>
              ) : (
                <a href="#architecture" className="tv-mobile-menu-link" onClick={() => setMobileOpen(false)}>
                  Architecture
                </a>
              )}
              <a href="#security" className="tv-mobile-menu-link" onClick={() => setMobileOpen(false)}>
                Security
              </a>
              <Link href="/tutorial" className="tv-mobile-menu-link" onClick={() => setMobileOpen(false)}>
                Documentation
              </Link>
              <Link href="/verify" className="tv-mobile-menu-link" onClick={() => setMobileOpen(false)}>
                Verify Download
              </Link>

              <div className="tv-mobile-menu-group">Desktop Sync</div>
              <a
                href="/Downloads/teamvault-drive.msi"
                download="teamvault-drive.msi"
                className="tv-mobile-menu-link"
                onClick={() => setMobileOpen(false)}
              >
                TeamVault Drive — Windows (.msi)
              </a>
              <a
                href="/Downloads/teamvault-drive-linux"
                download="teamvault-drive-linux"
                className="tv-mobile-menu-link"
                onClick={() => setMobileOpen(false)}
              >
                TeamVault Drive — Linux binary
              </a>
            </div>

            <div className="tv-mobile-menu-actions">
              {user ? (
                <>
                  <a href="/vault" className="tv-btn tv-btn-primary">
                    Go to Vault
                  </a>
                  <a href="/auth/logout" className="tv-btn tv-btn-secondary">
                    Log out
                  </a>
                </>
              ) : (
                <>
                  {isCommercial ? (
                    <button type="button" onClick={startTrial} className="tv-btn tv-btn-primary">
                      Start 14-day free trial
                    </button>
                  ) : (
                    <a href="/auth/login?returnTo=/vault" className="tv-btn tv-btn-primary">
                      Access Vault
                    </a>
                  )}
                  <a href="/auth/login?returnTo=/vault" className="tv-btn tv-btn-secondary">
                    Log in
                  </a>
                </>
              )}
            </div>
          </nav>
        )}
      </header>
    </>
  )
}
