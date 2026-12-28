import { notFound } from 'next/navigation'
import { isCommercialMode } from '@/lib/config'
import { MarketingShell } from '@/components/landing/MarketingShell'

/** TeamVault's own website. Self-hosted installs return 404 for these pages. */
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  if (!isCommercialMode()) notFound()
  return <MarketingShell>{children}</MarketingShell>
}
