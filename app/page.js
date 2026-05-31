'use client'

import HeroSection from '@/components/HeroSection'
import StatsSection from '@/components/StatsSection'
import CommunitiesSection from '@/components/CommunitiesSection'
import ResultsCarousel from '@/components/ResultsCarousel'
import WhyJoinUs from '@/components/WhyJoinUs'
import SocialPresence from '@/components/SocialPresence'
import FinalCTA from '@/components/FinalCTA'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <CommunitiesSection />
      <ResultsCarousel />
      <WhyJoinUs />
      <SocialPresence />
      <FinalCTA />
    </>
  )
}
