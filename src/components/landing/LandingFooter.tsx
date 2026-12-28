import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface LandingFooterProps {
  isCommercial?: boolean
}

export function LandingFooter({ isCommercial = true }: LandingFooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer className="tv-footer">
      <div className="tv-container">
        <div className="tv-footer-grid">
          <div className="tv-footer-brand">
            <Link href="/" className="tv-brand-link" aria-label="TeamVault home">
              <Image
                src="/images/teamvault-shield-name.png"
                alt="TeamVault"
                width={150}
                height={34}
                style={{ width: 'auto', height: 32 }}
              />
            </Link>
            <p>
              Secure business file management and document distribution with flat-rate, storage-based pricing and unlimited users.
            </p>
          </div>

          <div className="tv-footer-col">
            <h3>Product</h3>
            <ul>
              <li><a href="#capabilities">Capabilities</a></li>
              <li><a href="#solutions">Solutions</a></li>
              {isCommercial ? (
                <li><a href="#pricing">Pricing</a></li>
              ) : (
                <li><a href="#architecture">Architecture</a></li>
              )}
              <li><a href="#security">Security</a></li>
              <li><a href="/Downloads/teamvault-drive.msi" download="teamvault-drive.msi">TeamVault Drive (Windows)</a></li>
              <li><a href="/Downloads/teamvault-drive-linux" download="teamvault-drive-linux">TeamVault Drive (Linux)</a></li>
            </ul>
          </div>

          <div className="tv-footer-col">
            <h3>Resources</h3>
            <ul>
              <li><Link href="/tutorial">User Guide</Link></li>
              <li><Link href="/verify">Verify Download</Link></li>
              {isCommercial ? (
                <>
                  <li><Link href="/agent">Agent API</Link></li>
                  <li>
                    <a
                      href="https://github.com/witherstaff/teamvault-community"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Community Edition (GitHub)
                    </a>
                  </li>
                </>
              ) : (
                <li>
                  <a
                    href="https://www.teamvault.cloud"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    TeamVault Cloud (Managed SaaS)
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="tv-footer-col">
            <h3>Contact &amp; Account</h3>
            <ul>
              <li><a href="/auth/login?returnTo=/vault">Log in to Vault</a></li>
              <li>
                <a href="mailto:enterprise@teamvault.cloud">enterprise@teamvault.cloud</a>
              </li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className="tv-footer-bottom">
          <span>&copy; {year} TeamVault. All rights reserved.</span>
          <span>Flat-rate business file distribution · Unlimited users</span>
        </div>
      </div>
    </footer>
  )
}
