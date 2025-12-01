import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { TeamSection } from "@/components/team-section"

export const metadata: Metadata = {
  title: "À Propos | RNJ Immobilier | Équipe de Gestion Immobilière Rive-Nord",
  description:
    "Découvrez l'équipe RNJ Immobilier. Experts en gestion immobilière sur la Rive-Nord de Montréal. Service personnalisé et professionnel.",
}

export default function AProposPage() {
  return (
    <main className="min-h-screen bg-[#1a1a1a]">
      <Navbar />

      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 px-4 sm:px-6 lg:px-8">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/professional-business-team-meeting-office-modern.jpg"
            alt="Équipe professionnelle"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#2a2a2a]/90" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <span
            className="inline-block text-[#D4AF37] text-sm font-medium tracking-widest uppercase mb-4 animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            Notre Équipe
          </span>
          <h1
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6 text-balance animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Des experts dévoués à votre service
          </h1>
          <p
            className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            Une équipe passionnée qui met son expertise au service de vos investissements immobiliers.
          </p>
        </div>
      </section>

      <TeamSection />

      <Footer />
    </main>
  )
}
