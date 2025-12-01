import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ServicesPageContent } from "@/components/services-page-content"

export const metadata: Metadata = {
  title: "Services de Gestion Immobilière | RNJ Immobilier | Rive-Nord",
  description:
    "Services complets de gestion immobilière sur la Rive-Nord : location, entretien, administration, urgences 24/7. Laval, Blainville, Boisbriand, Sainte-Thérèse.",
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#1a1a1a]">
      <Navbar />
      <ServicesPageContent />
      <Footer />
    </main>
  )
}
