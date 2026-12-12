import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ship & Pack | USPS Shipping & Packing Services in Winchester, VA",
  description:
    "Authorized USPS shipping in Winchester, VA. Priority Mail, Express Mail, Ground Advantage, international shipping, and certified mail. Professional packing services. Drop off by 3 PM — same-day shipping subject to carrier schedules.",
  keywords: [
    "USPS shipping Winchester VA",
    "ship packages Winchester VA",
    "Priority Mail Winchester VA",
    "Priority Mail Express Winchester",
    "USPS Ground Advantage Winchester",
    "certified mail Winchester VA",
    "media mail Winchester VA",
    "international shipping Winchester VA",
    "packing services Winchester VA",
    "pack and ship Winchester VA",
    "USPS drop off Winchester",
    "flat rate shipping Winchester VA",
    "shipping store Winchester VA",
    "professional packing Winchester VA",
    // Boxes & supplies
    "boxes for sale Winchester VA",
    "buy moving boxes Winchester VA",
    "packing supplies Winchester VA",
    "bubble wrap Winchester VA",
    "packing peanuts Winchester VA",
    "shipping boxes Winchester VA",
    "packaging materials Winchester VA",
    "where to buy boxes Winchester VA",
    // Nearby areas
    "shipping store Stephens City VA",
    "shipping store Middletown VA",
    "shipping store Front Royal VA",
    "shipping store Martinsburg WV",
    "shipping store Inwood WV",
    "pack and ship Berryville VA",
    "shipping Frederick County VA",
  ],
  alternates: {
    canonical: "https://winchesterpackandship.com/ship-and-pack",
  },
  openGraph: {
    title: "Ship & Pack | USPS Shipping & Packing in Winchester, VA",
    description:
      "Authorized USPS shipping center in Winchester, VA. Priority Mail, Express, Ground, and international options. Professional packing. Drop off by 3 PM — same-day shipping subject to carrier schedules.",
    url: "https://winchesterpackandship.com/ship-and-pack",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Shipping & Packing Services",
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
    name: "USPS Shipping Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "USPS Priority Mail" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "USPS Priority Mail Express" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "USPS Ground Advantage" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "USPS International Shipping" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Professional Packing Services" } },
    ],
  },
};

export default function ShipAndPackLayout({ children }: { children: React.ReactNode }) {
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
