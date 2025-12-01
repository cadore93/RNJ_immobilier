import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display, Montserrat } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LocalBusinessJsonLd } from "@/components/json-ld"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const playfair = Playfair_Display({ subsets: ["latin"] })
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
})

export const metadata: Metadata = {
  title: "Gestion Immobilière Rive-Nord | RNJ Immobilier | Laval, Blainville, Boisbriand",
  description:
    "Gestion professionnelle d'immeubles locatifs sur la Rive-Nord de Montréal. Services complets : location, entretien, administration. Urgences 24/7. Laval, Blainville, Boisbriand, Sainte-Thérèse.",
  keywords: [
    "gestion immobilière",
    "Rive-Nord",
    "Laval",
    "Blainville",
    "Boisbriand",
    "gestion locative",
    "immeubles locatifs",
    "propriétaire",
    "gestion de locataires",
  ],
  authors: [{ name: "RNJ Immobilier" }],
  creator: "RNJ Immobilier",
  openGraph: {
    type: "website",
    locale: "fr_CA",
    url: "https://rnjimmobilier.ca",
    siteName: "RNJ Immobilier",
    title: "Gestion Immobilière Rive-Nord | RNJ Immobilier",
    description: "Gestion professionnelle d'immeubles locatifs sur la Rive-Nord. Services complets, urgences 24/7.",
    images: [
      {
        url: "/logo-rnj.png",
        width: 800,
        height: 600,
        alt: "RNJ Immobilier - Gestion Immobilière Rive-Nord",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gestion Immobilière Rive-Nord | RNJ Immobilier",
    description: "Gestion professionnelle d'immeubles locatifs sur la Rive-Nord. Services complets, urgences 24/7.",
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <head>
        <LocalBusinessJsonLd />
      </head>
      <body className={`${inter.className} ${montserrat.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
