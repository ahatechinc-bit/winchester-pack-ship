import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Services | Notary, Mailbox, Fax & Passport Photos in Winchester, VA",
  description:
    "Complete business services in Winchester, VA. Private mailbox rental, notary services, fax & scanning, passport photos, and secure shredding. Convenient, affordable, no appointment needed.",
  keywords: [
    "business services Winchester VA",
    "notary services Winchester VA",
    "mailbox rental Winchester VA",
    "private mailbox Winchester VA",
    "fax services Winchester VA",
    "document scanning Winchester VA",
    "passport photos Winchester VA",
    "document shredding Winchester VA",
    "business mailbox Winchester VA",
    "virtual mailbox Winchester VA",
    "notary public Winchester VA",
    "fax and copy Winchester VA",
    "business center Winchester VA",
    "real street address mailbox Winchester",
  ],
  alternates: {
    canonical: "https://winchesterpackandship.com/business-services",
  },
  openGraph: {
    title: "Business Services | Notary, Mailbox, Fax & Passport Photos in Winchester, VA",
    description:
      "Private mailbox rental, notary services, fax, scanning, passport photos, and shredding in Winchester, VA. No appointment needed.",
    url: "https://winchesterpackandship.com/business-services",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Business Services",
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
    name: "Business Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Private Mailbox Rental" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Notary Services" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Fax & Document Scanning" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Passport Photos" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Document Shredding" } },
    ],
  },
};

export default function BusinessServicesLayout({ children }: { children: React.ReactNode }) {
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
