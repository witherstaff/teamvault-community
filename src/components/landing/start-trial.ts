export type TrialPlanId = 'team' | 'pro' | 'business'

/** Read by /vault after sign-up, which then opens checkout for the chosen plan. */
export const TRIAL_INTENT_KEY = 'tv_trial_intent'

export function startTrial(planId: TrialPlanId = 'team') {
  try {
    localStorage.setItem(TRIAL_INTENT_KEY, planId)
  } catch {
    // Storage can be unavailable in private browsing; /vault still offers a trial
  }
  window.location.href = '/auth/login?returnTo=/vault&screen_hint=signup'
}
