"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Linkedin, Mail } from "lucide-react"

const teamMembers = [
  {
    name: "Jean-Philippe Raymond",
    role: "Président & Fondateur",
    description:
      "Avec plus de 2 ans d'expérience dans l'immobilier, Jean-Philippe a fondé RNJ Immobilier avec la vision de transformer la gestion locative sur la Rive-Nord. Il supervise l'ensemble des opérations et veille à maintenir les standards d'excellence qui font notre réputation.",
    image: "/professional-woman-executive-portrait-elegant.jpg",
  },
  {
    name: "Nathan Montpetit",
    role: "Directeur des Opérations",
    description:
      "Raphael coordonne l'ensemble des activités de gestion et d'entretien. Son expertise en maintenance préventive et sa rigueur assurent que chaque propriété est maintenue dans un état impeccable, maximisant ainsi la valeur de vos investissements.",
    image: "/professional-man-business-portrait-confident.jpg",
  },
  {
    name: "Raphael Lafleur",
    role: "Directrice des Relations Locataires",
    description:
      "Sophie gère toutes les interactions avec les locataires, de la sélection rigoureuse à la résolution des conflits. Son approche humaine et professionnelle contribue à maintenir un taux d'occupation exceptionnel et des relations harmonieuses.",
    image: "/professional-woman-customer-service-portrait-frien.jpg",
  },
]

export function TeamSection() {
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
    <section ref={sectionRef} className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col gap-8">
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className="animate-on-scroll opacity-0 bg-[#f5f5f5] border border-[#1a1a1a]/10 overflow-hidden hover:border-[#D4AF37]/50 transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
              style={{ animationDelay: `${0.2 + index * 0.15}s` }}
            >
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row">
                  {/* Image */}
                  <div className="md:w-1/3 relative overflow-hidden">
                    <div className="aspect-square md:aspect-auto md:h-full">
                      <img
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    {/* Gold accent bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] md:hidden" />
                    <div className="hidden md:block absolute top-0 bottom-0 right-0 w-1 bg-gradient-to-b from-[#D4AF37] to-[#B8860B]" />
                  </div>

                  {/* Content */}
                  <div className="md:w-2/3 p-6 lg:p-8 flex flex-col justify-center">
                    <span className="text-[#D4AF37] text-sm font-medium tracking-wider uppercase mb-2">
                      {member.role}
                    </span>
                    <h3 className="font-serif text-2xl lg:text-3xl text-[#1a1a1a] mb-4">{member.name}</h3>
                    <p className="text-[#1a1a1a]/60 leading-relaxed mb-6">{member.description}</p>

                    {/* Social Links */}
                    <div className="flex gap-3">
                      <a
                        href="#"
                        className="w-10 h-10 bg-[#1a1a1a]/10 hover:bg-gradient-to-br hover:from-[#D4AF37] hover:to-[#B8860B] hover:text-white flex items-center justify-center transition-all duration-300 text-[#1a1a1a]/60"
                        aria-label={`Email ${member.name}`}
                      >
                        <Mail className="w-5 h-5" />
                      </a>
                      <a
                        href="#"
                        className="w-10 h-10 bg-[#1a1a1a]/10 hover:bg-gradient-to-br hover:from-[#D4AF37] hover:to-[#B8860B] hover:text-white flex items-center justify-center transition-all duration-300 text-[#1a1a1a]/60"
                        aria-label={`LinkedIn ${member.name}`}
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
