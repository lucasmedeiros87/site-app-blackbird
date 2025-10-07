import { HeroSection } from "@/components/hero-section"
import { AppShowcaseSection } from "@/components/app-showcase-section"
import { TransparencySection } from "@/components/transparency-section"
import { AIFeaturesSection } from "@/components/ai-features-section"
import { FeaturesSection } from "@/components/features-section"
import { ComingSoonSection } from "@/components/coming-soon-section"
import { PricingSection } from "@/components/pricing-section"
import { TeamSection } from "@/components/team-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <HeroSection />
      <AppShowcaseSection />
      <TransparencySection />
      <AIFeaturesSection />
      <FeaturesSection />
      <ComingSoonSection />
      <PricingSection />
      <TeamSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
