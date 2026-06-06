import { Navbar } from "@/components/landing/Navbar"
import { HeroSection } from "@/components/landing/HeroSection"
import { FeaturesSection } from "@/components/landing/FeaturesSection"
import { TemplateShowcase } from "@/components/landing/TemplateShowcase"
import { HowItWorksSection } from "@/components/landing/HowItWorksSection"
import { TestimonialsSection } from "@/components/landing/TestimonialsSection"
import { AffiliateCtaSection } from "@/components/landing/AffiliateCtaSection"
import { FaqSection } from "@/components/landing/FaqSection"
import { Footer } from "@/components/landing/Footer"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TemplateShowcase />
        <TestimonialsSection />
        <AffiliateCtaSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  )
}
