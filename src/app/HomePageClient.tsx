import React from 'react'
import { LandingNav } from '@/components/landing/LandingNav'
import { LandingHero } from '@/components/landing/LandingHero'
import { LandingProblem } from '@/components/landing/LandingProblem'
import { LandingFeatures } from '@/components/landing/LandingFeatures'
import { LandingSolutions } from '@/components/landing/LandingSolutions'
import { LandingPricing } from '@/components/landing/LandingPricing'
import { LandingSecurity } from '@/components/landing/LandingSecurity'
import { LandingFaq } from '@/components/landing/LandingFaq'
import { LandingCta } from '@/components/landing/LandingCta'
import { LandingFooter } from '@/components/landing/LandingFooter'
import { CommunityArchitecture } from '@/components/landing/CommunityArchitecture'
import { SelfHostSection } from '@/components/landing/SelfHostSection'
import { CloudPitchSection } from '@/components/landing/CloudPitchSection'

interface HomePageClientProps {
  isCommercial?: boolean
}

export default function HomePageClient({ isCommercial = true }: HomePageClientProps = {}) {
  return (
    <div className="tv-marketing">
      <LandingNav isCommercial={isCommercial} />
      <main id="main-content">
        <LandingHero isCommercial={isCommercial} />
        <LandingProblem isCommercial={isCommercial} />
        <LandingFeatures isCommercial={isCommercial} />
        <LandingSolutions />
        {isCommercial ? (
          <LandingPricing isCommercial={true} />
        ) : (
          <CommunityArchitecture />
        )}
        <LandingSecurity isCommercial={isCommercial} />
        <LandingFaq isCommercial={isCommercial} />
        {isCommercial ? <SelfHostSection /> : <CloudPitchSection />}
        <LandingCta isCommercial={isCommercial} />
      </main>
      <LandingFooter isCommercial={isCommercial} />
    </div>
  )
}
