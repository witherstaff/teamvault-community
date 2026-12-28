export interface FaqItem {
  question: string
  answer: string
}

export const COMMERCIAL_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Does "unlimited users" include external clients, contractors, and partners?',
    answer:
      'Yes. You can invite employees, clients, subcontractors, and business partners into your workspace without paying per-seat fees. Each person signs in with their own account, inherits only the folder permissions you grant, and appears in the audit log.',
  },
  {
    question: 'How does the 14-day free trial work?',
    answer:
      'Team ($25/mo), Pro ($99/mo), and Business ($199/mo) plans start with a 14-day free trial via Stripe Checkout. You will not be charged during the 14-day period, and you can cancel anytime from your workspace billing portal before the trial ends.',
  },
  {
    question: 'What happens if our storage needs grow?',
    answer:
      'Workspace administrators can upgrade or manage their subscription directly from the Billing Portal inside the vault. If you need more than 8 TB, contact enterprise@teamvault.cloud for a custom storage tier.',
  },
  {
    question: 'How do Verified Downloads and PDF watermarking work?',
    answer:
      'Files placed in the Verified Downloads folder (PDF format) can be distributed with rules for expiry duration, maximum downloads, allowed recipient emails, and allowed IP addresses. Recipients authenticate before downloading. When watermarking is enabled, TeamVault prepends a cover page stamped with the downloader’s email, IP, UTC timestamp, session ID, and SHA-256 fingerprint, which can be checked on the public /verify page.',
  },
  {
    question: 'Which operating systems does TeamVault Drive support?',
    answer:
      'TeamVault Drive is available today for Windows (.msi installer) and Linux (native executable). Both clients authenticate with PKCE OAuth and enforce your workspace’s folder permissions and audit logging. Web access works in any modern desktop or mobile browser.',
  },
  {
    question: 'Can we restrict who is allowed to upload or delete files?',
    answer:
      'Yes. TeamVault separates Admin and Member roles and provides a per-user upload toggle. You can grant external partners or staff read-only access to specific folders while keeping upload and administrative controls restricted to designated managers.',
  },
  {
    question: 'Can we self-host TeamVault on our own storage infrastructure?',
    answer:
      'Yes. TeamVault Community Edition is source-available on GitHub and runs on your own S3-compatible object storage (such as Cloudflare R2, AWS S3, Wasabi, Backblaze B2, or MinIO). TeamVault Cloud provides the hosted, managed commercial service with Stripe billing and Slack integration.',
  },
]

export const COMMUNITY_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What storage backends work with TeamVault Community Edition?',
    answer:
      'TeamVault Community works with any S3-compatible object storage provider, including Cloudflare R2, AWS S3, Wasabi, Backblaze B2, DigitalOcean Spaces, and self-hosted MinIO.',
  },
  {
    question: 'Are there any user limits in Community Edition?',
    answer:
      'No. You can invite unlimited employees, clients, contractors, and partners to your self-hosted workspace with full folder-level access control and audit logging.',
  },
  {
    question: 'Which desktop platforms are supported by TeamVault Drive?',
    answer:
      'TeamVault Drive installers are provided for Windows (.msi) and Linux (native binary), using PKCE OAuth authentication against your workspace.',
  },
  {
    question: 'What is the difference between Community Edition and TeamVault Cloud?',
    answer:
      'Community Edition is self-hosted on your own infrastructure. TeamVault Cloud is the managed commercial SaaS service at teamvault.cloud, which handles hosting, updates, Stripe billing, Slack integration, and the Agent API.',
  },
]
