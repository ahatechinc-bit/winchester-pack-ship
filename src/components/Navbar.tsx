"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

const serviceLinks = [
  { label: "Ship & Pack",         href: "/ship-and-pack" },
  { label: "Print Services",      href: "/print-services" },
  { label: "Business Services",   href: "/business-services" },
  { label: "Document Services",   href: "/document-services" },
  { label: "Mailbox Rental",      href: "/mailbox-rental" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen]       = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-navy-200 bg-white/90 backdrop-blur-sm dark:border-navy-700 dark:bg-navy-950/90">
      <div className="mx-auto max-w-6xl px-6 py-2 flex items-center justify-between">

        {/* Logo + name */}
        <a href="/" className="flex items-center gap-3" aria-label="Winchester Pack & Ship — Home">
          <Image
            src="/logo.png"
            alt="Winchester Pack & Ship logo"
            width={88}
            height={88}
            className="object-contain shrink-0"
            priority
          />
          <div className="flex flex-col leading-tight">
            <span className="text-2xl font-extrabold text-navy-900 dark:text-white tracking-tight">
              Winchester
            </span>
            <span className="text-base font-bold text-amber-600 dark:text-amber-400 tracking-tight">
              Pack &amp; Ship
            </span>
            <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-semibold text-red-600 uppercase tracking-wide">
              🏡 Local & Family Owned
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">

          {/* Services dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen((v) => !v)}
              className="flex items-center gap-1 text-sm text-gray-600 hover:text-navy-900 transition-colors dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              Services
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {dropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-52 rounded-2xl border border-navy-200 bg-white shadow-lg py-1.5 dark:border-navy-700 dark:bg-navy-900">
                <a
                  href="/#services"
                  onClick={() => setDropdownOpen(false)}
                  className="block px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-zinc-500 cursor-pointer hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                >
                  All Services ↗
                </a>
                <div className="my-1 border-t border-navy-100 dark:border-navy-800" />
                {serviceLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-amber-50 hover:text-amber-700 dark:text-zinc-300 dark:hover:bg-navy-800 dark:hover:text-amber-400 transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="/#about"   className="text-sm text-gray-600 hover:text-navy-900 transition-colors dark:text-zinc-400 dark:hover:text-zinc-100">About</a>
          <a href="/#contact" className="text-sm text-gray-600 hover:text-navy-900 transition-colors dark:text-zinc-400 dark:hover:text-zinc-100">Contact</a>

          <a
            href="/#contact"
            className="rounded-full bg-amber-400 px-5 py-2 text-sm font-semibold text-zinc-950 hover:bg-amber-300 transition-colors"
          >
            Get in Touch
          </a>
        </nav>

        {/* Mobile hamburger */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col gap-1.5 p-1"
            aria-label="Toggle menu"
          >
            <span className={`block h-0.5 w-6 bg-gray-700 dark:bg-zinc-300 transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-gray-700 dark:bg-zinc-300 transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-gray-700 dark:bg-zinc-300 transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-navy-200 bg-white dark:border-navy-700 dark:bg-navy-950 px-6 py-4 flex flex-col gap-1">

          {/* Services accordion */}
          <button
            onClick={() => setMobileServicesOpen((v) => !v)}
            className="flex items-center justify-between w-full py-2.5 text-sm text-gray-700 dark:text-zinc-300 font-medium"
          >
            Services
            <svg
              className={`w-3.5 h-3.5 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {mobileServicesOpen && (
            <div className="pl-4 flex flex-col gap-0.5 mb-1">
              <a
                href="/#services"
                onClick={() => setMenuOpen(false)}
                className="py-2 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400"
              >
                All Services
              </a>
              {serviceLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-2 text-sm text-gray-600 dark:text-zinc-400 hover:text-navy-900 dark:hover:text-zinc-100"
                >
                  {l.label}
                </a>
              ))}
            </div>
          )}

          <a href="/#about"   onClick={() => setMenuOpen(false)} className="py-2.5 text-sm text-gray-700 dark:text-zinc-300 hover:text-navy-900 dark:hover:text-zinc-100">About</a>
          <a href="/#contact" onClick={() => setMenuOpen(false)} className="py-2.5 text-sm text-gray-700 dark:text-zinc-300 hover:text-navy-900 dark:hover:text-zinc-100">Contact</a>

          <a
            href="/#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 text-center hover:bg-amber-300 transition-colors"
          >
            Get in Touch
          </a>
        </div>
      )}
    </header>
  );
}
