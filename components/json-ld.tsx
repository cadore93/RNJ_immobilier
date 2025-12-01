export function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://rnjimmobilier.ca/#organization",
    name: "RNJ Immobilier",
    description:
      "Gestion immobilière professionnelle sur la Rive-Nord de Montréal. Services complets de gestion locative, entretien et administration d'immeubles.",
    url: "https://rnjimmobilier.ca",
    telephone: "+1-450-555-0123",
    email: "info@rnjimmobilier.ca",
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Boulevard des Laurentides",
      addressLocality: "Laval",
      addressRegion: "QC",
      postalCode: "H7G 2T1",
      addressCountry: "CA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 45.586,
      longitude: -73.792,
    },
    areaServed: [
      { "@type": "City", name: "Laval" },
      { "@type": "City", name: "Blainville" },
      { "@type": "City", name: "Boisbriand" },
      { "@type": "City", name: "Sainte-Thérèse" },
      { "@type": "City", name: "Rosemère" },
      { "@type": "City", name: "Terrebonne" },
      { "@type": "City", name: "Mascouche" },
      { "@type": "City", name: "Saint-Eustache" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:00",
      },
    ],
    priceRange: "$$",
    image: "https://rnjimmobilier.ca/logo-rnj.png",
    sameAs: ["https://www.facebook.com/rnjimmobilier", "https://www.linkedin.com/company/rnjimmobilier"],
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
}
