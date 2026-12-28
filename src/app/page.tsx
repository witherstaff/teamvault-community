import type { Metadata } from 'next'
import HomePageClient from './HomePageClient'
import { COMMERCIAL_FAQ_ITEMS, COMMUNITY_FAQ_ITEMS } from '@/components/landing/faq-data'

export const dynamic = 'force-dynamic'

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://www.teamvault.cloud'

function isCommercialMode(): boolean {
  return (
    process.env.NEXT_PUBLIC_COMMERCIAL_MODE === 'true' ||
    process.env.COMMERCIAL_MODE === 'true' ||
    Boolean(process.env.STRIPE_SECRET_KEY)
  )
}

const commercialMetadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: 'TeamVault — Business File Distribution Without Per-User Pricing',
  description:
    'Flat-rate business file management and secure document distribution from $25/month. Unlimited users, role-based folder access, dynamic PDF watermarking, and full download auditing.',
  authors: [{ name: 'TeamVault' }],
  creator: 'TeamVault',
  publisher: 'TeamVault',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  },
  alternates: {
    canonical: APP_URL,
  },
  openGraph: {
    type: 'website',
    url: APP_URL,
    siteName: 'TeamVault',
    title: 'TeamVault — Business File Distribution Without Per-User Pricing',
    description:
      'Unlimited users, folder-level access control, dynamic PDF watermarking, and complete download auditing from $25/month. Pay for storage, not seats.',
    images: [
      {
        url: `${APP_URL}/images/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'TeamVault — Flat-rate business file management and secure document distribution',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TeamVault — Business File Distribution Without Per-User Pricing',
    description:
      'Flat-rate business file storage and secure document distribution from $25/month. Unlimited users, PDF watermarking, and full download auditing.',
    images: [`${APP_URL}/images/og-image.png`],
  },
}

const communityMetadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: 'TeamVault Community Edition — Self-Hosted Business File Vault',
  description:
    'Source-available, self-hosted business file management on your own S3-compatible storage. Unlimited users, folder-level access control, PDF watermarking, and full download auditing.',
  authors: [{ name: 'TeamVault' }],
  creator: 'TeamVault',
  publisher: 'TeamVault',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  },
  alternates: {
    canonical: APP_URL,
  },
  openGraph: {
    type: 'website',
    url: APP_URL,
    siteName: 'TeamVault Community Edition',
    title: 'TeamVault Community Edition — Self-Hosted Business File Vault',
    description:
      'Self-hosted business file management on your own S3-compatible storage with unlimited users, PDF watermarking, and download auditing.',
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
      'Self-hosted business file management on S3-compatible storage. Unlimited users, PDF watermarking, and full download auditing.',
    images: [`${APP_URL}/images/og-image.png`],
  },
}

function buildFaqSchema(items: { question: string; answer: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

const commercialJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${APP_URL}/#organization`,
      name: 'TeamVault',
      url: APP_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${APP_URL}/images/teamvault-shield-name.png`,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${APP_URL}/#website`,
      url: APP_URL,
      name: 'TeamVault',
      publisher: { '@id': `${APP_URL}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${APP_URL}/#software`,
      name: 'TeamVault',
      url: APP_URL,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, Windows, Linux',
      description:
        'Business file management and secure document distribution platform with flat-rate storage pricing, unlimited users, role-based access control, dynamic PDF watermarking, and complete audit logging.',
      offers: [
        {
          '@type': 'Offer',
          name: 'Team',
          price: '25.00',
          priceCurrency: 'USD',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: '25.00',
            priceCurrency: 'USD',
            unitText: 'MONTH',
          },
          description:
            '1 TB storage, unlimited users, 100 verified downloads/month, 30-day recycle bin retention, role-based folder access, and full audit log.',
        },
        {
          '@type': 'Offer',
          name: 'Pro',
          price: '99.00',
          priceCurrency: 'USD',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: '99.00',
            priceCurrency: 'USD',
            unitText: 'MONTH',
          },
          description:
            '5 TB storage, unlimited users, 500 verified downloads/month, 90-day recycle bin retention, role-based folder access, and full audit log.',
        },
        {
          '@type': 'Offer',
          name: 'Business',
          price: '199.00',
          priceCurrency: 'USD',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: '199.00',
            priceCurrency: 'USD',
            unitText: 'MONTH',
          },
          description:
            '8 TB storage, unlimited users, 5,000 verified downloads/month, 365-day recycle bin retention, role-based folder access, and full audit log.',
        },
        {
          '@type': 'Offer',
          name: 'Enterprise',
          description:
            'Custom storage capacity, unlimited verified downloads, indefinite recycle bin retention, and tailored commercial terms.',
        },
      ],
      featureList: [
        'Flat-rate storage-based pricing with unlimited users',
        'Role-based and folder-level access control with groups',
        'Verified downloads with email allowlists, IP restrictions, expiry, and download limits',
        'Dynamic PDF cover-page watermarking with SHA-256 verification',
        'Centralized download and activity audit log',
        'TeamVault Drive desktop sync for Windows and Linux',
        'Temporary 120-second presigned download URLs',
        'Country-based geofencing with emailed bypass codes',
        'File version history and soft-delete recycle bin',
      ],
      publisher: { '@id': `${APP_URL}/#organization` },
    },
    buildFaqSchema(COMMERCIAL_FAQ_ITEMS),
  ],
}

const communityJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${APP_URL}/#organization`,
      name: 'TeamVault Community Edition',
      url: APP_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${APP_URL}/images/teamvault-shield-name.png`,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${APP_URL}/#website`,
      url: APP_URL,
      name: 'TeamVault Community Edition',
      publisher: { '@id': `${APP_URL}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${APP_URL}/#software`,
      name: 'TeamVault Community Edition',
      url: APP_URL,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, Windows, Linux',
      description:
        'Self-hosted business file management and document distribution platform on S3-compatible storage with unlimited users, PDF watermarking, and full audit logging.',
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
      publisher: { '@id': `${APP_URL}/#organization` },
    },
    buildFaqSchema(COMMUNITY_FAQ_ITEMS),
  ],
}

export function generateMetadata(): Metadata {
  return isCommercialMode() ? commercialMetadata : communityMetadata
}

export default function HomePage() {
  const isCommercial = isCommercialMode()
  const jsonLd = isCommercial ? commercialJsonLd : communityJsonLd

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePageClient isCommercial={isCommercial} />
    </>
  )
}
