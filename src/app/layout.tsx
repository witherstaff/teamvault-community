import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Auth0Provider } from '@auth0/nextjs-auth0/client'
import { isCommercialMode } from '@/lib/config'
import { SITE_URL } from '@/lib/site'


export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0F172A',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'TeamVault',
    template: '%s | TeamVault',
  },
  description: 'Business file management and document distribution.',
  // Self-hosted vaults are private and should not be indexed.
  robots: isCommercialMode() ? { index: true, follow: true } : { index: false, follow: false },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
        />
      </head>
      <body>
        <Auth0Provider>
          {children}
        </Auth0Provider>
      </body>
    </html>
  )
}
