"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { ContactForm } from "@/components/contact-form"

export function ContactPageContent() {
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
    <section ref={sectionRef}>
      {/* Hero Section */}
      <div className="relative pt-20 pb-24 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/modern-office-reception-desk-professional.jpg"
            alt="Contact RNJ Immobilier"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-[#2a2a2a]/90" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 lg:pt-28">
          <div className="text-center max-w-3xl mx-auto">
            <span
              className="animate-on-scroll opacity-0 text-[#D4AF37] text-sm font-semibold tracking-widest uppercase"
              style={{ animationDelay: "0.1s" }}
            >
              Contactez-nous
            </span>
            <h1
              className="animate-on-scroll opacity-0 mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight text-balance"
              style={{ animationDelay: "0.2s" }}
            >
              Parlons de votre projet
            </h1>
            <p
              className="animate-on-scroll opacity-0 mt-6 text-lg lg:text-xl text-white/70 leading-relaxed max-w-2xl mx-auto"
              style={{ animationDelay: "0.3s" }}
            >
              Notre équipe est à votre disposition pour répondre à toutes vos questions et vous accompagner dans la
              gestion de vos immeubles.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card
              className="animate-on-scroll opacity-0 bg-[#f8f8f8] border border-[#e5e5e5] hover:border-[#D4AF37]/50 transition-all duration-300"
              style={{ animationDelay: "0.2s" }}
            >
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <h3 className="font-semibold text-[#0f172a] mb-2">Téléphone</h3>
                <a href="tel:+14505550123" className="text-[#0f172a]/60 hover:text-[#D4AF37] transition-colors">
                  (450) 555-0123
                </a>
              </CardContent>
            </Card>

            <Card
              className="animate-on-scroll opacity-0 bg-[#f8f8f8] border border-[#e5e5e5] hover:border-[#D4AF37]/50 transition-all duration-300"
              style={{ animationDelay: "0.3s" }}
            >
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <h3 className="font-semibold text-[#0f172a] mb-2">Courriel</h3>
                <a
                  href="mailto:info@rnjimmobilier.ca"
                  className="text-[#0f172a]/60 hover:text-[#D4AF37] transition-colors"
                >
                  info@rnjimmobilier.ca
                </a>
              </CardContent>
            </Card>

            <Card
              className="animate-on-scroll opacity-0 bg-[#f8f8f8] border border-[#e5e5e5] hover:border-[#D4AF37]/50 transition-all duration-300"
              style={{ animationDelay: "0.4s" }}
            >
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <h3 className="font-semibold text-[#0f172a] mb-2">Adresse</h3>
                <p className="text-[#0f172a]/60">123 Boul. des Laurentides, Laval</p>
              </CardContent>
            </Card>

            <Card
              className="animate-on-scroll opacity-0 bg-[#f8f8f8] border border-[#e5e5e5] hover:border-[#D4AF37]/50 transition-all duration-300"
              style={{ animationDelay: "0.5s" }}
            >
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <h3 className="font-semibold text-[#0f172a] mb-2">Heures</h3>
                <p className="text-[#0f172a]/60">Lun - Ven: 9h - 17h</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="py-24 lg:py-32 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left Column - Text */}
            <div>
              <span
                className="animate-on-scroll opacity-0 text-[#D4AF37] text-sm font-semibold tracking-widest uppercase"
                style={{ animationDelay: "0.1s" }}
              >
                Estimation gratuite
              </span>
              <h2
                className="animate-on-scroll opacity-0 mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight text-balance"
                style={{ animationDelay: "0.2s" }}
              >
                Obtenez une soumission personnalisée
              </h2>
              <p
                className="animate-on-scroll opacity-0 mt-6 text-lg text-white/60 leading-relaxed"
                style={{ animationDelay: "0.3s" }}
              >
                Remplissez le formulaire ci-contre et un membre de notre équipe vous contactera dans les 24 heures pour
                discuter de vos besoins en gestion immobilière.
              </p>

              <div className="animate-on-scroll opacity-0 mt-10 space-y-6" style={{ animationDelay: "0.4s" }}>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#D4AF37]/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-white/80">Réponse garantie en 24h</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#D4AF37]/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-white/80">Estimation sans engagement</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#D4AF37]/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-white/80">Consultation gratuite incluse</span>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <Card
              className="animate-on-scroll opacity-0 bg-[#2a2a2a] border border-white/10"
              style={{ animationDelay: "0.3s" }}
            >
              <CardContent className="p-8 lg:p-10">
                <ContactForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="h-[400px] bg-[#2a2a2a] relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d89387.11364085148!2d-73.79203249697479!3d45.58603747053824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cc922a64276c6b1%3A0x5040cadae4d4060!2sLaval%2C%20QC!5e0!3m2!1sfr!2sca!4v1699999999999!5m2!1sfr!2sca"
          width="100%"
          height="100%"
          style={{ border: 0, filter: "grayscale(100%) contrast(1.1)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Localisation RNJ Immobilier"
        />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
      </div>
    </section>
  )
}
