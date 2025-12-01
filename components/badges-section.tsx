"use client"

import { useEffect, useRef } from "react"
import { Shield, Award, Building2, CheckCircle2 } from "lucide-react"

const badges = [
  {
    icon: Shield,
    title: "Gestion Professionnelle",
    description: "Certifiée et assurée",
  },
  {
    icon: Award,
    title: "Membre APQ",
    description: "Association des Propriétaires du Québec",
  },
  {
    icon: Building2,
    title: "Multi-Logements",
    description: "Spécialiste immeubles locatifs",
  },
  {
    icon: CheckCircle2,
    title: "Service Garanti",
    description: "Satisfaction assurée",
  },
]

export function BadgesSection() {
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
    <section ref={sectionRef} className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {badges.map((badge, index) => (
            <div
              key={badge.title}
              className="animate-on-scroll opacity-0 flex flex-col items-center text-center p-6 group"
              style={{ animationDelay: `${0.1 + index * 0.1}s` }}
            >
              <div className="w-16 h-16 lg:w-20 lg:h-20 border border-[#D4AF37]/30 flex items-center justify-center mb-4 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37]/5 transition-all duration-300">
                <badge.icon className="w-7 h-7 lg:w-8 lg:h-8 text-[#D4AF37]" />
              </div>
              <h3 className="font-semibold text-[#0f172a] text-sm lg:text-base mb-1">{badge.title}</h3>
              <p className="text-[#0f172a]/50 text-xs lg:text-sm">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
