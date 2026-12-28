import { NextRequest, NextResponse } from 'next/server'
import { requireSession } from '@/lib/auth'
import { provisionWorkspace } from '@/lib/workspace-provisioning'
import { getPlan, isCommercialMode } from '@/lib/config'

export const dynamic = 'force-dynamic'

/**
 * Community Edition only. On the hosted service, workspaces are created by the
 * Stripe webhook after checkout, so this route must not provision one.
 */
export async function POST(req: NextRequest) {
    try {
        const session = await requireSession(req)

        if (isCommercialMode()) {
            return NextResponse.json({ error: 'Start a trial or subscription to create a workspace' }, { status: 403 })
        }

        const { name } = await req.json()

        if (!name || typeof name !== 'string' || name.trim().length === 0) {
            return NextResponse.json({ error: 'Workspace name is required' }, { status: 400 })
        }

        // The plan is never taken from the request: a server administrator
        // changes it afterwards in /master-admin.
        const selectedPlan = getPlan('team')
        const storageLimitBytes = selectedPlan.storageLimitBytes || 1099511627776 // 1 TB default

        const result = await provisionWorkspace({
            name,
            planId: selectedPlan.id,
            storageLimitBytes,
            userId: session.userId,
            verifiedDownloadsPerMonth: selectedPlan.verifiedDownloadsPerMonth,
            recycleBinRetentionDays: selectedPlan.recycleBinRetentionDays,
        })

        return NextResponse.json({ workspace_id: result.workspaceId, slug: result.slug })
    } catch (err) {
        if (err instanceof Response) return err
        console.error('[CREATE WORKSPACE]', err)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
