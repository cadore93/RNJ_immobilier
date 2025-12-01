"use client"

import { useEffect, useRef } from "react"
import { MapPin } from "lucide-react"

export function SeoSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-16 lg:py-20 bg-[#f8f8f8]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="animate-on-scroll opacity-0 flex items-center justify-center gap-2 mb-6"
          style={{ animationDelay: "0.1s" }}
        >
          <MapPin className="w-5 h-5 text-[#D4AF37]" />
          <span className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase">Rive-Nord de Montréal</span>
        </div>

        <div className="animate-on-scroll opacity-0 text-center" style={{ animationDelay: "0.2s" }}>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0f172a] mb-6 text-balance">
            Votre partenaire en gestion immobilière sur la Rive-Nord
          </h2>

          <p className="text-[#0f172a]/70 leading-relaxed mb-4">
            RNJ Immobilier dessert fièrement les propriétaires d'immeubles locatifs de toute la Rive-Nord de Montréal.
            Que vous soyez à <strong>Laval</strong>, <strong>Blainville</strong>, <strong>Boisbriand</strong>,{" "}
            <strong>Sainte-Thérèse</strong>,<strong> Rosemère</strong>, <strong>Terrebonne</strong>,{" "}
            <strong>Mascouche</strong> ou <strong>Saint-Eustache</strong>, notre équipe locale connaît parfaitement le
            marché immobilier de votre région.
          </p>

          <p className="text-[#0f172a]/70 leading-relaxed">
            Nous offrons une gestion complète adaptée aux réalités du marché locatif québécois : respect du bail type,
            conformité à la Régie du logement, et connaissance approfondie des règlements municipaux locaux. Faites
            confiance à des experts de chez vous pour maximiser le rendement de vos investissements immobiliers.
          </p>
        </div>
      </div>
    </section>
  )
}
