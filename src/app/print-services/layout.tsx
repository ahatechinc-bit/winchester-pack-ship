import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Print Services | Business Cards, Flyers & Banners in Winchester, VA",
  description:
    "Professional printing services in Winchester, VA. Business cards, flyers, brochures, posters, banners, photo prints, and document finishing. Fast turnaround — walk in anytime, no appointment needed.",
  keywords: [
    "printing services Winchester VA",
    "business cards Winchester VA",
    "flyer printing Winchester VA",
    "brochure printing Winchester VA",
    "poster printing Winchester VA",
    "banner printing Winchester VA",
    "photo printing Winchester VA",
    "document printing Winchester VA",
    "color printing Winchester VA",
    "black and white printing Winchester VA",
    "laminating Winchester VA",
    "binding services Winchester VA",
    "print shop Winchester VA",
    "same day printing Winchester VA",
  ],
  alternates: {
    canonical: "https://winchesterpackandship.com/print-services",
  },
  openGraph: {
    title: "Print Services | Business Cards, Flyers & Banners in Winchester, VA",
    description:
      "Business cards, flyers, brochures, banners, and photo prints in Winchester, VA. Fast turnaround — walk in anytime.",
    url: "https://winchesterpackandship.com/print-services",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Printing Services",
  provider: {
    "@type": "LocalBusiness",
    name: "Winchester Pack & Ship",
    address: {
      "@type": "PostalAddress",
      streetAddress: "2261 Valley Ave",
      addressLocality: "Winchester",
      addressRegion: "VA",
      postalCode: "22601",
      addressCountry: "US",
    },
    telephone: "+15406947447",
    url: "https://winchesterpackandship.com",
  },
  areaServed: {
    "@type": "City",
    name: "Winchester",
    containedInPlace: { "@type": "State", name: "Virginia" },
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Print Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business Cards Printing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Flyer & Brochure Printing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Poster & Banner Printing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Photo Printing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Document Finishing (Laminating & Binding)" } },
    ],
  },
};

export default function PrintServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {children}
    </>
  );
}
