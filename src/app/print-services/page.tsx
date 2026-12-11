"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";

const tabs = [
  { id: "cards", label: "Business Cards & Stationery" },
  { id: "flyers", label: "Flyers & Brochures" },
  { id: "banners", label: "Posters & Banners" },
  { id: "photos", label: "Photo Prints" },
  { id: "finishing", label: "Document Finishing" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const content: Record<TabId, { icon: string; title: string; description: string; price: string }[]> = {
  cards: [
    {
      icon: "🪪",
      title: "Business Cards",
      description: "Standard and premium business cards with a professional finish. Choose from matte, gloss, or soft-touch coating. Single or double-sided.",
      price: "Ask in store",
    },
    {
      icon: "📝",
      title: "Letterhead & Envelopes",
      description: "Branded letterhead and matching envelopes for a polished, professional look. Great for invoices, proposals, and correspondence.",
      price: "Ask in store",
    },
    {
      icon: "📮",
      title: "Note Cards & Postcards",
      description: "Custom note cards and postcards for promotions, thank-yous, announcements, or personal use. Full color, any quantity.",
      price: "Ask in store",
    },
    {
      icon: "🗂️",
      title: "Presentation Folders",
      description: "Branded presentation folders for meetings, proposals, and sales packets. Available in a variety of sizes and finishes.",
      price: "Ask in store",
    },
  ],
  flyers: [
    {
      icon: "📄",
      title: "Single-Page Flyers",
      description: "Full-color flyers in half-sheet (5.5×8.5) or full-sheet (8.5×11) formats. Perfect for events, promotions, announcements, and menus.",
      price: "From $0.49/page",
    },
    {
      icon: "📰",
      title: "Tri-Fold Brochures",
      description: "Classic tri-fold brochures ideal for showcasing services, locations, or products. Printed on heavyweight stock with a professional finish.",
      price: "Ask in store",
    },
    {
      icon: "📖",
      title: "Bi-Fold Brochures",
      description: "Elegant bi-fold brochures for menus, programs, real estate listings, and service guides. Full color inside and out.",
      price: "Ask in store",
    },
    {
      icon: "🚪",
      title: "Door Hangers",
      description: "Eye-catching door hangers for local marketing campaigns, service announcements, or neighborhood outreach. Die-cut and ready to hang.",
      price: "Ask in store",
    },
  ],
  banners: [
    {
      icon: "🖼️",
      title: "Posters",
      description: "Custom posters in a wide range of sizes — from 11×17 all the way up to 24×36 and beyond. Great for events, offices, schools, and retail.",
      price: "Ask in store",
    },
    {
      icon: "🏷️",
      title: "Vinyl Banners",
      description: "Heavy-duty outdoor vinyl banners for storefronts, events, trade shows, and grand openings. Grommets included. Any size, full color.",
      price: "Ask in store",
    },
    {
      icon: "🎪",
      title: "Retractable Banners",
      description: "Professional retractable banner stands for trade shows, presentations, and pop-up events. Easy to set up and transport.",
      price: "Ask in store",
    },
    {
      icon: "🪟",
      title: "Window Clings & Decals",
      description: "Custom window clings, static decals, and perforated window film for storefronts, vehicles, and promotional displays.",
      price: "Ask in store",
    },
  ],
  photos: [
    {
      icon: "📸",
      title: "Standard Photo Prints",
      description: "High-quality photo prints in all standard sizes: 4×6, 5×7, 8×10, and larger. Printed on professional photo paper with vivid, lasting color.",
      price: "Ask in store",
    },
    {
      icon: "🖼️",
      title: "Large Photo Enlargements",
      description: "Blow up your favorite photos to wall-size prints. Available on photo paper, canvas, or foam board mounting.",
      price: "Ask in store",
    },
    {
      icon: "🎨",
      title: "Canvas Prints",
      description: "Turn your photos into stunning canvas art. Gallery-wrapped and ready to hang. Perfect gifts and home décor.",
      price: "Ask in store",
    },
    {
      icon: "💌",
      title: "Photo Greeting Cards",
      description: "Personalized photo greeting cards for holidays, birthdays, announcements, and special occasions. Printed and folded.",
      price: "Ask in store",
    },
  ],
  finishing: [
    {
      icon: "📚",
      title: "Comb & Spiral Binding",
      description: "Comb binding and spiral coil binding for reports, manuals, presentations, and books. Lay-flat binding for easy reading.",
      price: "From $3.00",
    },
    {
      icon: "🔥",
      title: "Thermal Binding",
      description: "Clean, professional thermal binding for proposals, reports, and portfolios. Gives documents a polished, book-like appearance.",
      price: "Ask in store",
    },
    {
      icon: "🪪",
      title: "Laminating",
      description: "Protect documents, ID cards, menus, signs, and photos with professional lamination. Available in multiple sizes and thicknesses.",
      price: "From $1.50",
    },
    {
      icon: "✂️",
      title: "Cutting, Folding & Collating",
      description: "Precision cutting for custom sizes, scoring and folding for mailers and cards, and collating for multi-page document sets.",
      price: "Ask in store",
    },
  ],
};

export default function PrintServicesPage() {
  const [activeTab, setActiveTab] = useState<TabId>("cards");

  return (
    <>
      <Navbar />
      <main className="pt-28">

        {/* Hero */}
        <section className="py-20 px-6 bg-navy-50 border-b border-navy-200 text-center dark:bg-navy-900 dark:border-navy-700">
          <div className="mx-auto max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
              Print Services
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-navy-900 dark:text-white leading-tight">
              Professional Printing<br className="hidden sm:block" /> in Winchester, VA
            </h1>
            <p className="text-gray-600 dark:text-zinc-400 text-lg leading-relaxed max-w-xl mx-auto">
              Business cards, flyers, posters, banners, photo prints, and finishing services — all in one place. Walk in, no appointment needed.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <a
                href="#services"
                className="rounded-full bg-amber-400 px-8 py-3.5 text-sm font-semibold text-zinc-950 hover:bg-amber-300 transition-colors"
              >
                See All Services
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
                  <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">{item.price}</span>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Why us strip */}
        <section className="py-14 px-6 bg-navy-50 dark:bg-navy-900 border-t border-navy-200 dark:border-navy-700">
          <div className="mx-auto max-w-5xl grid sm:grid-cols-3 gap-6 text-center">
            {[
              { icon: "🚶", title: "Walk-Ins Welcome", desc: "No appointment needed. Come in and we'll take care of you right away." },
              { icon: "⚡", title: "Fast Turnaround", desc: "Most print jobs are ready same day or while you wait." },
              { icon: "📁", title: "Bring Any File", desc: "Email your file, bring a USB drive, or upload it. PDF, Word, JPEG — we handle it all." },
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
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Ready to Print?</h2>
            <p className="text-gray-400 leading-relaxed">
              Walk in to our Winchester store or call ahead for large jobs. We&apos;ll give you a quote on the spot.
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
              2261 Valley Ave, Winchester, VA 22601 &nbsp;·&nbsp; Mon–Fri 10am–6pm &nbsp;·&nbsp; Sat 12pm–4pm
            </p>
          </div>
        </section>

      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}
