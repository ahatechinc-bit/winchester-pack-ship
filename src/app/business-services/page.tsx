"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";

const tabs = [
  { id: "mailbox",  label: "Mailbox & Mail" },
  { id: "notary",   label: "Notary Services" },
  { id: "fax",      label: "Fax & Scanning" },
  { id: "passport", label: "Passport Photos" },
  { id: "shredding",label: "Shredding & Supplies" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const content: Record<TabId, { icon: string; title: string; description: string; price: string; cta?: { label: string; href: string } }[]> = {
  mailbox: [
    {
      icon: "📬",
      title: "Private Mailbox Rental",
      description:
        "Get a real street address you can use for personal or business mail. Available in small, medium, and large box sizes. Secure, private, and always accessible.",
      price: "Starting at $22/mo",
      cta: { label: "Inquire Now →", href: "/mailbox-rental" },
    },
    {
      icon: "💻",
      title: "Virtual Mailbox",
      description:
        "Manage your mail from anywhere. We receive, scan, and email your mail so you can view it on your phone or computer — no need to visit the store.",
      price: "Ask in store",
    },
    {
      icon: "📦",
      title: "Package Acceptance",
      description:
        "We accept packages on your behalf from any carrier and hold them securely until you pick them up. Never miss a delivery again.",
      price: "Included with mailbox",
    },
    {
      icon: "✈️",
      title: "Mail Forwarding",
      description:
        "Traveling or relocated? We'll forward your mail to any address — locally or anywhere in the world. Flexible forwarding schedules available.",
      price: "Ask in store",
    },
  ],

  notary: [
    {
      icon: "✍️",
      title: "Notary Public",
      description:
        "Get documents notarized quickly and conveniently. We notarize affidavits, contracts, powers of attorney, deeds, consent forms, and more.",
      price: "Ask in store",
    },
    {
      icon: "📋",
      title: "Affidavits & Sworn Statements",
      description:
        "Sworn statements, statutory declarations, and affidavits notarized on the spot. Bring a valid government-issued ID and your documents.",
      price: "Ask in store",
    },
    {
      icon: "🏠",
      title: "Real Estate Documents",
      description:
        "Deeds, mortgage documents, title transfers, and closing paperwork notarized professionally. We work with buyers, sellers, and real estate agents.",
      price: "Ask in store",
    },
    {
      icon: "⚖️",
      title: "Legal & Business Documents",
      description:
        "Contracts, business agreements, powers of attorney, corporate resolutions, and other legal documents notarized accurately and efficiently.",
      price: "Ask in store",
    },
  ],

  fax: [
    {
      icon: "📠",
      title: "Send a Fax",
      description:
        "Send faxes locally, nationally, or internationally. Commonly used for legal documents, medical records, insurance forms, and contracts.",
      price: "From $1.50/page",
    },
    {
      icon: "📥",
      title: "Receive a Fax",
      description:
        "Have faxes sent directly to our store. We'll hold them securely until you pick them up or notify you by phone or email when they arrive.",
      price: "From $1.00/page",
    },
    {
      icon: "🔍",
      title: "Document Scanning",
      description:
        "We scan your documents at high resolution and deliver them via email, USB drive, or cloud upload. Great for archiving, sharing, and digital record-keeping.",
      price: "From $1.00/page",
    },
    {
      icon: "☁️",
      title: "Digital File Delivery",
      description:
        "Receive your scanned documents as PDFs or JPEGs delivered to your email, saved to a USB drive, or uploaded to your preferred cloud storage service.",
      price: "Included with scanning",
    },
  ],

  passport: [
    {
      icon: "🛂",
      title: "Passport Photos",
      description:
        "Official U.S. passport photos taken and printed to exact government specifications. Ready in minutes — no appointment needed.",
      price: "Ask in store",
    },
    {
      icon: "🌍",
      title: "Visa Photos",
      description:
        "Visa photos for international travel sized to the requirements of any country. We stay current on photo requirements for major destinations worldwide.",
      price: "Ask in store",
    },
    {
      icon: "🪪",
      title: "ID & Employment Photos",
      description:
        "Photos for driver's license renewals, government ID cards, employee badges, and other identification purposes. Fast and professional.",
      price: "Ask in store",
    },
    {
      icon: "📝",
      title: "Government Form Photos",
      description:
        "Photos for green card applications, naturalization, TSA PreCheck, Global Entry, and other government applications requiring a compliant photo.",
      price: "Ask in store",
    },
  ],

  shredding: [
    {
      icon: "🗑️",
      title: "Document Shredding",
      description:
        "Securely destroy sensitive documents, financial records, medical files, and confidential paperwork. Priced by the pound — bring as much or as little as you need.",
      price: "Ask in store",
    },
    {
      icon: "💳",
      title: "Credit Card & Media Destruction",
      description:
        "Safely destroy old credit cards, hard drives, CDs, and other media containing sensitive personal or business information.",
      price: "Ask in store",
    },
    {
      icon: "📦",
      title: "Packaging Supplies",
      description:
        "Boxes in all sizes, bubble wrap, packing peanuts, foam inserts, tape, and specialty materials available in-store. Everything you need to pack safely.",
      price: "In-store pricing",
    },
    {
      icon: "🎁",
      title: "Promotional Products",
      description:
        "Custom branded items for your business — pens, tote bags, mugs, apparel, and more. Great for events, giveaways, and employee gifts. Ask us for a quote.",
      price: "Ask in store",
    },
  ],
};

export default function BusinessServicesPage() {
  const [activeTab, setActiveTab] = useState<TabId>("mailbox");

  return (
    <>
      <Navbar />
      <main className="pt-28">

        {/* Hero */}
        <section className="py-20 px-6 bg-navy-50 border-b border-navy-200 text-center dark:bg-navy-900 dark:border-navy-700">
          <div className="mx-auto max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
              Business Services
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-navy-900 dark:text-white leading-tight">
              Everything Your Business<br className="hidden sm:block" /> Needs in One Stop
            </h1>
            <p className="text-gray-600 dark:text-zinc-400 text-lg leading-relaxed max-w-xl mx-auto">
              Mailbox rental, notary services, faxing, scanning, passport photos, shredding, and more — all available at our Winchester location.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <a
                href="#services"
                className="rounded-full bg-amber-400 px-8 py-3.5 text-sm font-semibold text-zinc-950 hover:bg-amber-300 transition-colors"
              >
                Explore Services
              </a>
              <a
                href="tel:+15406947447"
                className="rounded-full border border-navy-200 dark:border-navy-600 px-8 py-3.5 text-sm font-semibold text-navy-900 dark:text-white hover:border-navy-400 transition-colors"
              >
                📞 Call Us
              </a>
            </div>
          </div>
        </section>

        {/* Tabbed services */}
        <section id="services" className="py-16 px-6 bg-white dark:bg-navy-950">
          <div className="mx-auto max-w-6xl">

            {/* Tab bar */}
            <div className="flex flex-wrap gap-2 mb-10 border-b border-navy-200 dark:border-navy-700 pb-0">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-3 text-sm font-semibold rounded-t-xl border border-b-0 transition-colors -mb-px ${
                    activeTab === tab.id
                      ? "bg-white dark:bg-navy-950 border-navy-200 dark:border-navy-700 text-amber-600 dark:text-amber-400"
                      : "bg-navy-50 dark:bg-navy-900 border-transparent text-gray-500 dark:text-zinc-400 hover:text-navy-900 dark:hover:text-white hover:bg-white dark:hover:bg-navy-800"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {content[activeTab].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-navy-200 dark:border-navy-700 bg-white dark:bg-navy-900 p-6 flex flex-col gap-3 hover:border-amber-400/60 hover:shadow-sm transition-all"
                >
                  <span className="text-3xl">{item.icon}</span>
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-navy-900 dark:text-white mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">{item.description}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">{item.price}</span>
                    {item.cta && (
                      <a
                        href={item.cta.href}
                        className="text-xs font-semibold text-navy-900 dark:text-white hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                      >
                        {item.cta.label}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Trust strip */}
        <section className="py-14 px-6 bg-navy-50 dark:bg-navy-900 border-t border-navy-200 dark:border-navy-700">
          <div className="mx-auto max-w-5xl grid sm:grid-cols-3 gap-6 text-center">
            {[
              { icon: "🏡", title: "Local & Family Owned", desc: "You're working with real people in Winchester — not a chain or a call center." },
              { icon: "🚶", title: "Walk-Ins Always Welcome", desc: "No appointment needed for most services. Come in and we'll take care of you." },
              { icon: "⚡", title: "Fast & Convenient", desc: "Most services are completed while you wait — in and out in minutes." },
            ].map((p) => (
              <div key={p.title} className="space-y-2">
                <span className="text-3xl">{p.icon}</span>
                <p className="font-semibold text-navy-900 dark:text-white">{p.title}</p>
                <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6 bg-navy-900 dark:bg-navy-950 text-center">
          <div className="mx-auto max-w-2xl space-y-5">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Have a Question? We&apos;re Here.
            </h2>
            <p className="text-gray-400 leading-relaxed">
              Not sure if we offer what you need? Give us a call or stop by — we&apos;ll figure it out together.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <a
                href="/#contact"
                className="rounded-full bg-amber-400 px-8 py-3.5 text-sm font-semibold text-zinc-950 hover:bg-amber-300 transition-colors"
              >
                Get in Touch
              </a>
              <a
                href="tel:+15406947447"
                className="rounded-full border border-gray-600 px-8 py-3.5 text-sm font-semibold text-gray-200 hover:border-gray-400 hover:text-white transition-colors"
              >
                📞 (540) 694-7447
              </a>
            </div>
            <p className="text-xs text-gray-500 pt-2">
              2261 Valley Ave, Winchester, VA 22601 &nbsp;·&nbsp; Mon–Fri 10am–6pm &nbsp;·&nbsp; Sat 10am–2pm
            </p>
          </div>
        </section>

      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}
