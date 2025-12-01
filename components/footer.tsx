import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Linkedin } from "lucide-react"

const footerLinks = {
  services: [
    { label: "Location de logements", href: "/services" },
    { label: "Gestion des locataires", href: "/services" },
    { label: "Entretien préventif", href: "/services" },
    { label: "Administration", href: "/services" },
  ],
  company: [
    { label: "À propos", href: "/a-propos" },
    { label: "Notre équipe", href: "/a-propos" },
    { label: "Carrières", href: "#" },
    { label: "Contact", href: "/#contact" },
  ],
  legal: [
    { label: "Politique de confidentialité", href: "#" },
    { label: "Conditions d'utilisation", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 lg:py-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column - replaced with RNJ logo */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Image src="/logo-rnj.png" alt="RNJ Immobilier" width={140} height={50} className="h-12 w-auto" />
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Votre partenaire de confiance pour la gestion immobilière sur la Rive-Nord de Montréal depuis plus de 15
              ans.
            </p>
            {/* Social Links - square */}
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-gradient-to-br hover:from-[#D4AF37] hover:to-[#B8860B] flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-gradient-to-br hover:from-[#D4AF37] hover:to-[#B8860B] flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-gradient-to-br hover:from-[#D4AF37] hover:to-[#B8860B] flex items-center justify-center transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-white font-semibold mb-6">Services</h3>
            <ul className="space-y-4">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-white/50 hover:text-[#D4AF37] transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="text-white font-semibold mb-6">Entreprise</h3>
            <ul className="space-y-4">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-white/50 hover:text-[#D4AF37] transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-white font-semibold mb-6">Contactez-nous</h3>
            <ul className="space-y-4 text-sm text-white/50">
              <li>
                <span className="block text-white/30 text-xs uppercase tracking-wider mb-1">Téléphone</span>
                (450) 555-0123
              </li>
              <li>
                <span className="block text-white/30 text-xs uppercase tracking-wider mb-1">Courriel</span>
                info@rnjimmobilier.ca
              </li>
              <li>
                <span className="block text-white/30 text-xs uppercase tracking-wider mb-1">Adresse</span>
                123 Boulevard des Laurentides
                <br />
                Laval, QC H7G 2T1
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">© 2025 RNJ Immobilier. Tous droits réservés.</p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="text-white/30 hover:text-white/50 transition-colors text-sm"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
