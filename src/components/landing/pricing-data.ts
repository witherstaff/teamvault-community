import { STORAGE_PLANS } from '@/lib/config'

export interface PublicPlan {
  id: 'team' | 'pro' | 'business' | 'enterprise'
  name: string
  priceMonthly: number | null
  priceDisplay: string
  priceSuffix: string
  storageLabel: string
  verifiedDownloadsLabel: string
  recycleBinLabel: string
  summary: string
  featured?: boolean
  highlights: string[]
}

const PLAN_COPY: Record<
  PublicPlan['id'],
  { summary: string; featured?: boolean; extraHighlights: string[] }
> = {
  team: {
    summary: 'For small businesses and teams distributing files to staff, clients, or contractors.',
    extraHighlights: [
      'Role-based & folder-level access control',
      'Full activity audit log',
      'TeamVault Drive (Windows & Linux)',
      'Slack integration included',
    ],
  },
  pro: {
    summary: 'For growing agencies, MSPs, and operations teams with larger libraries and external distribution.',
    featured: true,
    extraHighlights: [
      'Role-based & folder-level access control',
      'Full activity audit log & file version history',
      'TeamVault Drive (Windows & Linux)',
      'Country-based geofencing & Slack integration',
    ],
  },
  business: {
    summary: 'For organizations managing high-volume document distribution and longer recovery windows.',
    extraHighlights: [
      'Role-based & folder-level access control',
      'Full activity audit log & file version history',
      'TeamVault Drive (Windows & Linux)',
      'Country-based geofencing & Slack integration',
    ],
  },
  enterprise: {
    summary: 'For large organizations requiring custom storage capacity and tailored commercial terms.',
    extraHighlights: [
      'Unlimited verified downloads',
      'Indefinite recycle bin retention',
      'Custom storage limits & onboarding',
      'All security, geofencing & audit controls',
    ],
  },
}

function formatVerifiedDownloads(limit: number | null): string {
  if (limit === null) return 'Unlimited verified downloads'
  return `${limit.toLocaleString('en-US')} verified downloads / mo`
}

function formatRecycleBin(days: number | null): string {
  if (days === null) return 'Indefinite recycle bin retention'
  if (days === 365) return '1-year recycle bin retention'
  return `${days}-day recycle bin retention`
}

export const PUBLIC_PLANS: PublicPlan[] = (['team', 'pro', 'business', 'enterprise'] as const).map(
  (id) => {
    const cfg = STORAGE_PLANS.find((p) => p.id === id)
    const copy = PLAN_COPY[id]
    const storageLabel = cfg?.storageLimitLabel ?? 'Custom'
    const priceMonthly = cfg?.priceMonthly ?? null
    const verifiedDownloadsLabel = formatVerifiedDownloads(cfg?.verifiedDownloadsPerMonth ?? null)
    const recycleBinLabel = formatRecycleBin(cfg?.recycleBinRetentionDays ?? null)

    const baseHighlights =
      id === 'enterprise'
        ? ['Custom encrypted storage capacity', 'Unlimited users']
        : [
            `${storageLabel} storage included`,
            'Unlimited users',
            verifiedDownloadsLabel,
            recycleBinLabel,
          ]

    return {
      id,
      name: cfg?.name ?? id,
      priceMonthly,
      priceDisplay: priceMonthly !== null ? `$${priceMonthly}` : 'Custom',
      priceSuffix: priceMonthly !== null ? '/mo' : '',
      storageLabel,
      verifiedDownloadsLabel:
        cfg?.verifiedDownloadsPerMonth === null
          ? 'Unlimited'
          : `${(cfg?.verifiedDownloadsPerMonth ?? 0).toLocaleString('en-US')} / mo`,
      recycleBinLabel:
        cfg?.recycleBinRetentionDays === null
          ? 'Indefinite'
          : cfg?.recycleBinRetentionDays === 365
          ? '365 days'
          : `${cfg?.recycleBinRetentionDays ?? 30} days`,
      summary: copy.summary,
      featured: copy.featured,
      highlights: [...baseHighlights, ...copy.extraHighlights],
    }
  }
)
