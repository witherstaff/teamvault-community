'use client'

import React from 'react'
import Image from 'next/image'
import { useUser } from '@auth0/nextjs-auth0/client'
import { PendingRedirect } from './PendingRedirect'

/** Site root on self-hosted installs. Marketing pages exist only on the hosted service. */
export function SelfHostedSignIn() {
  const { user } = useUser()

  return (
    <div className="tv-marketing tv-signin">
      <PendingRedirect />
      <main className="tv-signin-box">
        <Image
          src="/images/teamvault-shield-name.png"
          alt="TeamVault"
          width={180}
          height={40}
          style={{ width: 'auto', height: 40 }}
          priority
        />
        <h1 className="tv-h2">{user ? 'You are signed in' : 'Sign in to your file vault'}</h1>
        <a
          href={user ? '/vault' : '/auth/login?returnTo=/vault'}
          className="tv-btn tv-btn-primary tv-btn-lg tv-btn-block"
        >
          {user ? 'Open vault' : 'Sign in'}
        </a>
        <p className="tv-signin-links">
          <a href="/tutorial">User guide</a>
          <a href="/verify">Verify a download</a>
        </p>
      </main>
    </div>
  )
}
