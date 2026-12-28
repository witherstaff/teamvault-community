import { STORAGE_PLANS } from '@/lib/config'
import type { TrialPlanId } from './start-trial'

/** Plan facts come from STORAGE_PLANS so the site cannot drift from enforced limits. */
export interface PublicPlan {
  id: TrialPlanId | 'enterprise'
  name: string
  priceMonthly: number | null
  storage: string
  verifiedDownloads: string
  recycleBin: string
  summary: string
}

const SUMMARIES: Record<PublicPlan['id'], string> = {
  team: 'For one team or a small business sharing documents with staff and clients.',
  pro: 'For larger file libraries and regular distribution outside the company.',
  business: 'For high-volume distribution, with a year to recover deleted files.',
  enterprise: 'For storage above 8 TB or purchasing on your own terms.',
}

export const PUBLIC_PLANS: PublicPlan[] = (Object.keys(SUMMARIES) as PublicPlan['id'][]).map((id) => {
  const plan = STORAGE_PLANS.find((p) => p.id === id)
  if (!plan) throw new Error(`Pricing page: plan "${id}" is missing from STORAGE_PLANS`)
  return {
    id,
    name: plan.name,
    priceMonthly: plan.priceMonthly,
    storage: plan.storageLimitLabel,
    verifiedDownloads:
      plan.verifiedDownloadsPerMonth === null
        ? 'Unlimited'
        : `${plan.verifiedDownloadsPerMonth.toLocaleString('en-US')} a month`,
    recycleBin: plan.recycleBinRetentionDays === null ? 'No expiry' : `${plan.recycleBinRetentionDays} days`,
    summary: SUMMARIES[id],
  }
})

/** Schema.org offers, built from the same data as the visible prices. */
export const PLAN_OFFERS = PUBLIC_PLANS.filter((p) => p.priceMonthly !== null).map((p) => ({
  '@type': 'Offer',
  name: p.name,
  price: p.priceMonthly!.toFixed(2),
  priceCurrency: 'USD',
  priceSpecification: {
    '@type': 'UnitPriceSpecification',
    price: p.priceMonthly!.toFixed(2),
    priceCurrency: 'USD',
    unitText: 'MONTH',
  },
  description: `${p.storage} storage, unlimited users, ${p.verifiedDownloads} verified downloads, ${p.recycleBin} recycle bin retention.`,
}))
