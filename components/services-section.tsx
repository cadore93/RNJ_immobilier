"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { UserCheck, Wrench, Key } from "lucide-react"

const services = [
  {
    icon: UserCheck,
    title: "Location & Locataires",
    description:
      "Recherche rapide, enquêtes de crédit rigoureuses, vérification d'emploi et dossier Régie du logement. Nous trouvons les locataires idéaux pour vos propriétés.",
  },
  {
    icon: Wrench,
    title: "Gestion des Entretiens",
    description:
      "Espaces communs propres, maintenance proactive et gestion des bris d'immeuble. Votre propriété reste en parfait état, en tout temps.",
  },
  {
    icon: Key,
    title: "Gestion des Départs",
    description:
      "Suivi rigoureux lors des déménagements et ménage complet après le départ. Une transition sans tracas pour vous et vos locataires.",
  },
]

export function ServicesSection() {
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
    <section ref={sectionRef} id="services" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            className="animate-on-scroll opacity-0 text-[#D4AF37] text-sm font-semibold tracking-widest uppercase"
            style={{ animationDelay: "0.1s" }}
          >
            Nos Services
          </span>
          <h2
            className="animate-on-scroll opacity-0 mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1a1a1a] tracking-tight text-balance"
            style={{ animationDelay: "0.2s" }}
          >
            Une gestion complète pour votre tranquillité d'esprit
          </h2>
          <p
            className="animate-on-scroll opacity-0 mt-6 text-lg text-[#1a1a1a]/60 leading-relaxed"
            style={{ animationDelay: "0.3s" }}
          >
            De la recherche de locataires à l'entretien quotidien, nous offrons une gamme complète de services pour
            maximiser la valeur de vos investissements.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="animate-on-scroll opacity-0 group bg-[#f5f5f5] border border-[#1a1a1a]/10 hover:border-[#D4AF37]/50 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden hover:-translate-y-2"
              style={{ animationDelay: `${0.4 + index * 0.15}s` }}
            >
              <CardContent className="p-8 lg:p-10">
                {/* Icon */}
                <div className="w-14 h-14 bg-[#D4AF37]/10 flex items-center justify-center mb-6 group-hover:bg-[#D4AF37] transition-colors duration-300">
                  <service.icon className="w-7 h-7 text-[#D4AF37] group-hover:text-white transition-colors duration-300" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-[#1a1a1a] mb-4">{service.title}</h3>
                <p className="text-[#1a1a1a]/60 leading-relaxed">{service.description}</p>

                {/* Decorative Line */}
                <div className="mt-8 pt-6 border-t border-[#1a1a1a]/10">
                  <span className="text-[#D4AF37] text-sm font-medium group-hover:underline cursor-pointer">
                    En savoir plus →
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
