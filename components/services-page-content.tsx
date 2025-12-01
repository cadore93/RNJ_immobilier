"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  UserCheck,
  Wrench,
  Key,
  FileText,
  Shield,
  TrendingUp,
  Clock,
  Banknote,
  Building,
  CheckCircle,
} from "lucide-react"

const mainServices = [
  {
    icon: UserCheck,
    title: "Location & Locataires",
    description:
      "Recherche rapide, enquêtes de crédit rigoureuses, vérification d'emploi et dossier Régie du logement. Nous trouvons les locataires idéaux pour vos propriétés.",
    features: [
      "Enquête de crédit approfondie",
      "Vérification des références",
      "Rédaction du bail conforme",
      "Inspection d'entrée détaillée",
    ],
  },
  {
    icon: Wrench,
    title: "Gestion des Entretiens",
    description:
      "Espaces communs propres, maintenance proactive et gestion des bris d'immeuble. Votre propriété reste en parfait état, en tout temps.",
    features: [
      "Entretien préventif planifié",
      "Réseau d'entrepreneurs qualifiés",
      "Réponse rapide aux urgences",
      "Suivi des travaux en temps réel",
    ],
  },
  {
    icon: Key,
    title: "Gestion des Départs",
    description:
      "Suivi rigoureux lors des déménagements et ménage complet après le départ. Une transition sans tracas pour vous et vos locataires.",
    features: [
      "Inspection de sortie complète",
      "Gestion des dépôts de garantie",
      "Remise en état rapide",
      "Relocation accélérée",
    ],
  },
]

const additionalServices = [
  {
    icon: FileText,
    title: "Administration Complète",
    description: "Facturation, perception des loyers, gestion des retards et rapports financiers mensuels.",
  },
  {
    icon: Shield,
    title: "Conformité Légale",
    description: "Respect de toutes les réglementations de la Régie du logement et des normes municipales.",
  },
  {
    icon: TrendingUp,
    title: "Optimisation des Revenus",
    description: "Analyse du marché locatif et ajustement stratégique des loyers pour maximiser vos profits.",
  },
  {
    icon: Clock,
    title: "Disponibilité 24/7",
    description: "Ligne d'urgence pour les locataires et intervention rapide en cas de problème.",
  },
  {
    icon: Banknote,
    title: "Gestion Financière",
    description: "Suivi des dépenses, budgets prévisionnels et rapports fiscaux pour vos déclarations.",
  },
  {
    icon: Building,
    title: "Gestion Multi-Immeubles",
    description: "Solution centralisée pour gérer plusieurs propriétés avec efficacité et cohérence.",
  },
]

export function ServicesPageContent() {
  const sectionRef = useRef<HTMLDivElement>(null)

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
    <div ref={sectionRef}>
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/modern-luxury-apartment-interior-real-estate-prope.jpg"
            alt="Intérieur appartement moderne"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#2a2a2a]/90" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span
              className="animate-on-scroll opacity-0 text-[#D4AF37] text-sm font-semibold tracking-widest uppercase"
              style={{ animationDelay: "0.1s" }}
            >
              Nos Services
            </span>
            <h1
              className="animate-on-scroll opacity-0 mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight text-balance"
              style={{ animationDelay: "0.2s" }}
            >
              Des solutions sur mesure pour votre patrimoine
            </h1>
            <p
              className="animate-on-scroll opacity-0 mt-6 text-lg lg:text-xl text-white/70 leading-relaxed"
              style={{ animationDelay: "0.3s" }}
            >
              Une gamme complète de services professionnels pour optimiser la gestion de vos immeubles et maximiser vos
              revenus locatifs.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {mainServices.map((service, index) => (
              <div
                key={index}
                className={`animate-on-scroll opacity-0 flex flex-col lg:flex-row gap-8 lg:gap-16 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
                style={{ animationDelay: `${0.2 + index * 0.15}s` }}
              >
                {/* Icon Card */}
                <div className="w-full lg:w-1/3">
                  <div className="bg-[#f5f5f5] p-12 flex items-center justify-center group">
                    <div className="w-24 h-24 bg-[#D4AF37]/10 flex items-center justify-center group-hover:bg-[#D4AF37] transition-colors duration-300">
                      <service.icon className="w-12 h-12 text-[#D4AF37] group-hover:text-white transition-colors duration-300" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="w-full lg:w-2/3">
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1a1a1a] mb-4">{service.title}</h2>
                  <p className="text-[#1a1a1a]/60 text-lg leading-relaxed mb-6">{service.description}</p>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                        <span className="text-[#1a1a1a]/70">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span
              className="animate-on-scroll opacity-0 text-[#D4AF37] text-sm font-semibold tracking-widest uppercase"
              style={{ animationDelay: "0.1s" }}
            >
              Services Additionnels
            </span>
            <h2
              className="animate-on-scroll opacity-0 mt-4 text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight text-balance"
              style={{ animationDelay: "0.2s" }}
            >
              Une prise en charge globale
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => (
              <Card
                key={index}
                className="animate-on-scroll opacity-0 group bg-[#2a2a2a] border border-white/10 hover:border-[#D4AF37]/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 flex items-center justify-center mb-5 group-hover:bg-[#D4AF37] transition-colors duration-300">
                    <service.icon className="w-6 h-6 text-[#D4AF37] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="animate-on-scroll opacity-0 bg-[#1a1a1a] p-10 lg:p-16 text-center border border-white/10"
            style={{ animationDelay: "0.2s" }}
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4 text-balance">
              Prêt à simplifier votre gestion immobilière?
            </h2>
            <p className="text-white/60 text-lg mb-8 max-w-2xl mx-auto">
              Contactez-nous dès aujourd'hui pour une estimation gratuite et découvrez comment nous pouvons optimiser
              vos revenus locatifs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="btn-gold text-white font-medium px-8 h-12 border-0" asChild>
                <Link href="/#contact">Obtenir une soumission</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 font-medium px-8 h-12 bg-transparent transition-all duration-300"
                asChild
              >
                <Link href="/a-propos">Découvrir l'équipe</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
