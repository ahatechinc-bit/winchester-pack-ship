import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mailbox Rental | Private Mailbox & Real Street Address in Winchester, VA",
  description:
    "Rent a secure private mailbox in Winchester, VA. Get a real street address, accept packages from all major delivery services, and check mail on your schedule. Monthly, quarterly, and annual plans available.",
  keywords: [
    "mailbox rental Winchester VA",
    "private mailbox Winchester VA",
    "PO box alternative Winchester VA",
    "real street address mailbox Winchester",
    "secure mailbox rental Winchester VA",
    "business mailbox rental Winchester VA",
    "accept packages Winchester VA",
    "mailbox services Winchester VA",
    "rent a mailbox Winchester VA",
    "personal mailbox Winchester VA",
    "mail forwarding Winchester VA",
    "package receiving Winchester VA",
    "mailbox plans Winchester VA",
    "mailbox 22601",
  ],
  alternates: {
    canonical: "https://winchesterpackandship.com/mailbox-rental",
  },
  openGraph: {
    title: "Mailbox Rental | Private Mailbox & Street Address in Winchester, VA",
    description:
      "Secure private mailbox rental with a real street address in Winchester, VA. Accept packages from all major delivery services. Monthly, quarterly, and annual plans.",
    url: "https://winchesterpackandship.com/mailbox-rental",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Private Mailbox Rental",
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
  offers: [
    {
      "@type": "Offer",
      name: "Small Mailbox — Monthly Plan",
      description: "Small private mailbox for individuals and light mail volume.",
      priceCurrency: "USD",
    },
    {
      "@type": "Offer",
      name: "Medium Mailbox — Monthly Plan",
      description: "Medium private mailbox for small businesses and regular package recipients.",
      priceCurrency: "USD",
    },
    {
      "@type": "Offer",
      name: "Large Mailbox — Monthly Plan",
      description: "Large private mailbox for businesses with high mail and package volume.",
      priceCurrency: "USD",
    },
  ],
};

export default function MailboxRentalLayout({ children }: { children: React.ReactNode }) {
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
