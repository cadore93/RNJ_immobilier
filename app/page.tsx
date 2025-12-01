import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { ValueProposition } from "@/components/value-proposition"
import { UrgenceSection } from "@/components/urgence-section"
import { BadgesSection } from "@/components/badges-section"
import { SeoSection } from "@/components/seo-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#1a1a1a]">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <ValueProposition />
      <UrgenceSection />
      <BadgesSection />
      <SeoSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
