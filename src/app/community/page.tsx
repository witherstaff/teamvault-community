import type { Metadata } from 'next'
import CommunityPageClient from './CommunityPageClient'
import { COMMUNITY_FAQ_ITEMS } from '@/components/landing/faq-data'

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://www.teamvault.cloud'

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: 'TeamVault Community Edition — Self-Hosted Business File Vault',
  description:
    'TeamVault Community is the source-available, self-hosted edition of TeamVault. Run on your own S3-compatible storage with unlimited users, PDF watermarking, and complete audit logs.',
  authors: [{ name: 'TeamVault' }],
  creator: 'TeamVault',
  publisher: 'TeamVault',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  },
  alternates: {
    canonical: `${APP_URL}/community`,
  },
  openGraph: {
    type: 'website',
    url: `${APP_URL}/community`,
    siteName: 'TeamVault Community Edition',
    title: 'TeamVault Community Edition — Self-Hosted Business File Vault',
    description:
      'Self-hosted business file management on your own S3-compatible storage with unlimited users, verified downloads, PDF watermarking, and full audit logs.',
    images: [
      {
        url: `${APP_URL}/images/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'TeamVault Community Edition',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TeamVault Community Edition — Self-Hosted Business File Vault',
    description:
      'Self-hosted business file vault on S3-compatible storage with unlimited users, PDF watermarking, and full download auditing.',
    images: [`${APP_URL}/images/og-image.png`],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${APP_URL}/community#software`,
      name: 'TeamVault Community Edition',
      url: `${APP_URL}/community`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, Windows, Linux',
      description:
        'Self-hosted business file management and document distribution platform on S3-compatible storage with unlimited users, PDF watermarking, and complete audit logging.',
      featureList: [
        'Self-hosted on any S3-compatible storage',
        'Unlimited users with no per-seat licensing',
        'Role-based and folder-level access control',
        'Dynamic PDF cover-page watermarking with SHA-256 verification',
        'Verified downloads with email and IP allowlists',
        'Centralized activity audit log',
        'TeamVault Drive desktop sync for Windows and Linux',
        'Temporary 120-second presigned download URLs',
      ],
      publisher: {
        '@type': 'Organization',
        name: 'TeamVault',
        url: APP_URL,
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: COMMUNITY_FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
}

export default function CommunityPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CommunityPageClient />
    </>
  )
}
