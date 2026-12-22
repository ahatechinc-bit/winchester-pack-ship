import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import CookieNotice from "@/components/CookieNotice";
import HolidayEffects from "@/components/HolidayEffects";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://winchesterpackandship.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Winchester Pack & Ship | Shipping, Printing & Mailbox Services in Winchester, VA",
    template: "%s | Winchester Pack & Ship",
  },

  description:
    "Local & family owned shipping store at 2261 Valley Ave, Winchester, VA. Shipping, professional packing, boxes & packaging supplies for sale, printing, and private mailbox rental. Serving Winchester, Stephens City, Middletown, Berryville, Martinsburg WV, and surrounding areas.",

  keywords: [
    // Core services — Winchester
    "shipping store Winchester VA",
    "pack and ship Winchester VA",
    "packing and shipping Winchester VA",
    "professional packing services Winchester VA",
    "package drop-off Winchester VA",
    "printing services Winchester VA",
    "private mailbox rental Winchester VA",
    "mailbox rental Winchester VA",
    "document services Winchester VA",
    "business services Winchester VA",
    "local family owned shipping Winchester VA",
    // Boxes & packaging supplies
    "boxes for sale Winchester VA",
    "buy moving boxes Winchester VA",
    "packing supplies Winchester VA",
    "bubble wrap Winchester VA",
    "packing peanuts Winchester VA",
    "shipping boxes Winchester VA",
    "packaging supplies near Winchester VA",
    "where to buy boxes Winchester VA",
    // Nearby cities & communities
    "shipping store Stephens City VA",
    "pack and ship Stephens City VA",
    "shipping store Middletown VA",
    "shipping store Front Royal VA",
    "packing supplies Berryville VA",
    "shipping store Martinsburg WV",
    "shipping store Inwood WV",
    "shipping near Shenandoah Valley VA",
    "shipping store Frederick County VA",
    // Location
    "2261 Valley Ave Winchester VA",
    "Valley Ave shipping Winchester",
  ],

  authors: [{ name: "Winchester Pack & Ship" }],
  creator: "Winchester Pack & Ship",
  publisher: "Winchester Pack & Ship",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Winchester Pack & Ship",
    title: "Winchester Pack & Ship | Shipping, Printing & Mailbox Services",
    description:
      "Local shipping, packing, printing, and mailbox services in Winchester, VA. Drop off by 3 PM — same-day shipping subject to carrier schedules.",
    images: [
      {
        url: "/logo.png",
        width: 1080,
        height: 1080,
        alt: "Winchester Pack & Ship — Shipping, Printing & Mailbox Services",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Winchester Pack & Ship | Shipping & Printing in Winchester, VA",
    description:
      "Local shipping, packing, printing, and mailbox services in Winchester, VA. Walk in — no appointment needed.",
    images: ["/logo.png"],
  },

  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col pb-16 md:pb-0">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme');if(s==='dark'||(s===null&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
        <ThemeProvider>
          {children}
          <HolidayEffects />
          <CookieNotice />
        </ThemeProvider>
      </body>
    </html>
  );
}
