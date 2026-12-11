"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";

const tabs = [
  { id: "priority",   label: "Priority Mail" },
  { id: "express",    label: "Express Mail" },
  { id: "ground",     label: "Ground & Economy" },
  { id: "international", label: "International" },
  { id: "packing",    label: "Packing Services" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const content: Record<TabId, { icon: string; title: string; description: string; badge?: string; price: string }[]> = {
  priority: [
    {
      icon: "📦",
      title: "Priority Mail®",
      badge: "Most Popular",
      description:
        "Reliable 1–3 business day delivery anywhere in the United States. Includes free tracking and up to $100 of insurance. Accepts packages up to 70 lbs.",
      price: "Starting at $9.35",
    },
    {
      icon: "🗃️",
      title: "Priority Mail Flat Rate®",
      description:
        "Ship anything that fits in a flat rate box or envelope for one low price — regardless of weight or destination. No measuring, no guessing.",
      price: "From $10.40 (envelope)",
    },
    {
      icon: "📮",
      title: "Priority Mail Regional Rate®",
      description:
        "Cost-effective option for packages that fall within specific weight and distance thresholds. Often cheaper than standard Priority Mail for shorter distances.",
      price: "Ask in store for rates",
    },
    {
      icon: "✅",
      title: "Signature Confirmation",
      description:
        "Add a signature requirement to any Priority Mail shipment for extra security. Ideal for high-value items, legal documents, or anything that requires proof of delivery.",
      price: "Add-on service",
    },
  ],

  express: [
    {
      icon: "⚡",
      title: "Priority Mail Express®",
      badge: "Fastest",
      description:
        "The fastest domestic postal option — guaranteed overnight or 1–2 day delivery to most U.S. addresses. Available 365 days a year including weekends and holidays.",
      price: "Starting at $28.75",
    },
    {
      icon: "📋",
      title: "Priority Mail Express Flat Rate",
      description:
        "Overnight flat rate envelopes for urgent documents and small items. Same overnight guarantee at a fixed price — great for contracts, checks, and legal paperwork.",
      price: "From $29.95",
    },
    {
      icon: "🔒",
      title: "Express with Insurance",
      description:
        "Priority Mail Express includes up to $100 of insurance automatically. Need more coverage? We can add additional insurance for valuable or fragile shipments.",
      price: "Additional coverage available",
    },
    {
      icon: "📍",
      title: "Real-Time Tracking",
      description:
        "Every Express shipment includes free real-time tracking with delivery notifications. Know exactly where your package is at every step of the way.",
      price: "Included",
    },
  ],

  ground: [
    {
      icon: "🚚",
      title: "USPS Ground Advantage™",
      badge: "Best Value",
      description:
        "Affordable 2–5 business day ground shipping for packages up to 70 lbs. Includes tracking and up to $100 of insurance. A smart choice for non-urgent shipments.",
      price: "Starting at $5.00",
    },
    {
      icon: "📚",
      title: "Media Mail®",
      description:
        "The most economical way to ship books, CDs, DVDs, educational materials, and printed music. Delivery in 2–8 business days. Weight limit 70 lbs.",
      price: "Starting at $3.65",
    },
    {
      icon: "📬",
      title: "First-Class Mail®",
      description:
        "Affordable option for letters, postcards, and small lightweight packages up to 13 oz. Standard delivery in 1–5 business days.",
      price: "Starting at $0.68",
    },
    {
      icon: "📦",
      title: "Certified Mail®",
      description:
        "Get legal proof of mailing and delivery with Certified Mail. Ideal for important documents, legal notices, tax forms, and anything requiring a delivery record.",
      price: "From $4.85 + postage",
    },
  ],

  international: [
    {
      icon: "🌍",
      title: "Priority Mail International®",
      description:
        "Ship to over 180 countries with 6–10 business day estimated delivery. Includes tracking to many destinations and up to $200 of insurance.",
      price: "Ask in store for rates",
    },
    {
      icon: "✈️",
      title: "Priority Mail Express International®",
      description:
        "The fastest international postal option — 3–5 business day estimated delivery to major destinations worldwide. Includes tracking and up to $200 of insurance.",
      price: "Ask in store for rates",
    },
    {
      icon: "📮",
      title: "First-Class Package International®",
      description:
        "Economical international shipping for small packages up to 4 lbs. Delivery times vary by destination. Great for lightweight goods, samples, and personal items.",
      price: "Ask in store for rates",
    },
    {
      icon: "📋",
      title: "Customs Forms & Documentation",
      description:
        "We handle all required customs forms and documentation for your international shipment. We'll guide you through restricted items and import regulations.",
      price: "Included with shipment",
    },
  ],

  packing: [
    {
      icon: "🎁",
      title: "Professional Packing",
      description:
        "Our team professionally packs your items using the right materials for the job. Fragile, oversized, oddly shaped — we pack it right the first time, every time.",
      price: "Ask in store",
    },
    {
      icon: "📦",
      title: "Custom Box Selection",
      description:
        "We carry boxes in dozens of sizes and can cut custom boxes for items that don't fit standard dimensions. The right box makes all the difference.",
      price: "From $1.50",
    },
    {
      icon: "🛡️",
      title: "Fragile Item Packing",
      description:
        "Special handling for fragile, breakable, or high-value items. We use foam inserts, double-boxing, and industry-approved wrapping techniques for maximum protection.",
      price: "Ask in store",
    },
    {
      icon: "🗃️",
      title: "Packing Supplies",
      description:
        "Boxes, bubble wrap, packing peanuts, foam rolls, packing paper, tape, and specialty materials all available in-store. Buy just what you need.",
      price: "In-store pricing",
    },
  ],
};

export default function ShipAndPackPage() {
  const [activeTab, setActiveTab] = useState<TabId>("priority");

  return (
    <>
      <Navbar />
      <main className="pt-28">

        {/* Hero */}
        <section className="py-20 px-6 bg-navy-50 border-b border-navy-200 text-center dark:bg-navy-900 dark:border-navy-700">
          <div className="mx-auto max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
              Ship &amp; Pack
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-navy-900 dark:text-white leading-tight">
              Postal Shipping &amp; Professional<br className="hidden sm:block" /> Packing in Winchester, VA
            </h1>
            <p className="text-gray-600 dark:text-zinc-400 text-lg leading-relaxed max-w-xl mx-auto">
              Authorized postal shipping with every service option — Priority, Express, Ground, and International. Bring it in packed or unpacked and we'll handle the rest.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <a
                href="#services"
                className="rounded-full bg-amber-400 px-8 py-3.5 text-sm font-semibold text-zinc-950 hover:bg-amber-300 transition-colors"
              >
                See All Options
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
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-3xl">{item.icon}</span>
                    {item.badge && (
                      <span className="shrink-0 rounded-full bg-amber-100 dark:bg-amber-400/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-navy-900 dark:text-white mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">{item.description}</p>
                  </div>
                  <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">{item.price}</span>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Trust strip */}
        <section className="py-14 px-6 bg-navy-50 dark:bg-navy-900 border-t border-navy-200 dark:border-navy-700">
          <div className="mx-auto max-w-5xl grid sm:grid-cols-3 gap-6 text-center">
            {[
              { icon: "📍", title: "Drop Off by 3 PM", desc: "Packages dropped off by 3 PM ship out the same day, subject to carrier pickup schedules." },
              { icon: "📊", title: "We Compare Rates", desc: "We find the best service level for your budget and delivery timeline — no guessing." },
              { icon: "🛡️", title: "Packed to Protect", desc: "Items we pack are packed right. If it breaks in transit after we pack it, we stand behind our work." },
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
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Ready to Ship?</h2>
            <p className="text-gray-400 leading-relaxed">
              Walk in with your package — packed or unpacked. We&apos;ll take care of everything from there.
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
