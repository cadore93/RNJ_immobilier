"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin } from "lucide-react"
import { ContactForm } from "@/components/contact-form"

export function ContactSection() {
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
    <section ref={sectionRef} id="contact" className="py-24 lg:py-32 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            className="animate-on-scroll opacity-0 text-[#D4AF37] text-sm font-semibold tracking-widest uppercase"
            style={{ animationDelay: "0.1s" }}
          >
            Contact
          </span>
          <h2
            className="animate-on-scroll opacity-0 mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight text-balance"
            style={{ animationDelay: "0.2s" }}
          >
            Obtenez votre estimation gratuite
          </h2>
          <p
            className="animate-on-scroll opacity-0 mt-6 text-lg text-white/60 leading-relaxed"
            style={{ animationDelay: "0.3s" }}
          >
            Remplissez le formulaire ci-dessous et un membre de notre équipe vous contactera dans les plus brefs délais.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card
              className="animate-on-scroll opacity-0 bg-[#2a2a2a] border border-white/10 hover:border-[#D4AF37]/30 transition-all duration-300"
              style={{ animationDelay: "0.4s" }}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Téléphone</h3>
                    <a href="tel:+14505550123" className="text-white/60 hover:text-[#D4AF37] transition-colors">
                      (450) 555-0123
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card
              className="animate-on-scroll opacity-0 bg-[#2a2a2a] border border-white/10 hover:border-[#D4AF37]/30 transition-all duration-300"
              style={{ animationDelay: "0.5s" }}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Courriel</h3>
                    <a
                      href="mailto:info@rnjimmobilier.ca"
                      className="text-white/60 hover:text-[#D4AF37] transition-colors"
                    >
                      info@rnjimmobilier.ca
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card
              className="animate-on-scroll opacity-0 bg-[#2a2a2a] border border-white/10 hover:border-[#D4AF37]/30 transition-all duration-300"
              style={{ animationDelay: "0.6s" }}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Adresse</h3>
                    <p className="text-white/60">
                      123 Boulevard des Laurentides
                      <br />
                      Laval, QC H7G 2T1
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card
            className="animate-on-scroll opacity-0 lg:col-span-2 bg-[#2a2a2a] border border-white/10"
            style={{ animationDelay: "0.5s" }}
          >
            <CardContent className="p-8 lg:p-10">
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
