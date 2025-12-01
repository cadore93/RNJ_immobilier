import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactPageContent } from "@/components/contact-page-content"

export const metadata: Metadata = {
  title: "Contact | RNJ Immobilier | Estimation Gratuite Rive-Nord",
  description:
    "Contactez RNJ Immobilier pour une estimation gratuite de gestion immobilière sur la Rive-Nord. Laval, Blainville, Boisbriand. Réponse en 24h.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <ContactPageContent />
      <Footer />
    </main>
  )
}
