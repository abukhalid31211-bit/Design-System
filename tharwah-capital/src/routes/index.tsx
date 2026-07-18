import { createFileRoute } from '@tanstack/react-router'
import { LiveTicker } from '@/components/site/LiveTicker'
import { Hero } from '@/components/home/Hero'
import { TrustBadges } from '@/components/home/TrustBadges'
import { CtaSection } from '@/components/home/CtaSection'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      <LiveTicker />
      <Hero />
      <TrustBadges />
      <CtaSection />
    </div>
  )
}

