"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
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
    <section ref={sectionRef} id="accueil" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/luxury-modern-apartment-building-exterior-architec.jpg"
          alt="Immeuble moderne"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1a1a1a]/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-2xl">
          <div
            className="animate-on-scroll opacity-0 inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 mb-8"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="w-2 h-2 bg-[#D4AF37]" />
            <span className="text-white/90 text-sm font-medium">Rive-Nord de Montréal</span>
          </div>

          {/* Headline */}
          <h1
            className="animate-on-scroll opacity-0 text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight tracking-tight text-balance"
            style={{ animationDelay: "0.2s" }}
          >
            Gestion Immobilière <span className="text-[#D4AF37]">Clé en Main</span> sur la Rive-Nord
          </h1>

          {/* Subheadline */}
          <p
            className="animate-on-scroll opacity-0 mt-6 text-lg sm:text-xl text-white/70 leading-relaxed max-w-xl"
            style={{ animationDelay: "0.3s" }}
          >
            Maximisez vos revenus locatifs sans les tracas. Gestion de locataires, entretien et administration — nous
            nous occupons de tout.
          </p>

          {/* CTA Buttons */}
          <div
            className="animate-on-scroll opacity-0 mt-10 flex flex-col sm:flex-row gap-4"
            style={{ animationDelay: "0.4s" }}
          >
            <Button size="lg" className="btn-gold text-white font-medium px-8 py-6 text-base border-0" asChild>
              <a href="#contact" className="flex items-center gap-2">
                Parler à un expert
                <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 font-medium px-8 py-6 text-base bg-transparent transition-all duration-300"
              asChild
            >
              <a href="#services">Découvrir nos services</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
