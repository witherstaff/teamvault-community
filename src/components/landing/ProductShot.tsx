import React from 'react'
import Image from 'next/image'

/**
 * Screenshots of the real TeamVault interface, captured with sample data.
 * Keep the "sample data" caption: the companies and people shown are invented.
 */
const SHOTS = {
  vault: {
    src: '/images/product/vault.webp',
    width: 1120,
    height: 620,
    alt: 'TeamVault file list for the Verified Downloads folder. Two files are struck through, one marked Limit reached and one marked Revoked. The storage meter shows 312 GB used of 1 TB.',
  },
  link: {
    src: '/images/product/link-options.webp',
    width: 520,
    height: 600,
    alt: 'Link Options dialog for a PDF: expires in 7 days, 5 downloads maximum, two allowed email addresses, one allowed IP address, and watermarking turned on.',
  },
  access: {
    src: '/images/product/folder-access.webp',
    width: 712,
    height: 442,
    alt: 'Set Folder Access screen limiting a client folder to one named user and two groups.',
  },
  audit: {
    src: '/images/product/audit-log.webp',
    width: 832,
    height: 339,
    alt: 'Audit log listing a download, a desktop app upload, a folder access change, a blocked country and a sign-in, each with time, result and person.',
  },
  cover: {
    src: '/images/product/watermark-cover.webp',
    width: 612,
    height: 842,
    alt: 'Cover page added to a watermarked PDF, showing the file, workspace, recipient email, download time, IP address, session ID and SHA-256 checksum.',
  },
} as const

export type ShotName = keyof typeof SHOTS

interface ProductShotProps {
  name: ShotName
  caption: string
  priority?: boolean
  sizes?: string
  className?: string
}

export function ProductShot({
  name,
  caption,
  priority = false,
  sizes = '(max-width: 960px) 100vw, 600px',
  className = '',
}: ProductShotProps) {
  const shot = SHOTS[name]
  return (
    <figure className={`tv-shot ${className}`}>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        priority={priority}
      />
      <figcaption>{caption} Sample data.</figcaption>
    </figure>
  )
}
