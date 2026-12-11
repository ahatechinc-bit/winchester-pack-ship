"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const photos = [
  { src: "/images/exterior.jpg",     alt: "Winchester Pack & Ship — full building exterior" },
  { src: "/images/evening1.jpg",     alt: "Winchester Pack & Ship — evening storefront" },
  { src: "/images/counter.jpg",      alt: "Winchester Pack & Ship — front counter" },
  { src: "/images/evening2.jpg",     alt: "Winchester Pack & Ship — evening lit sign" },
  { src: "/images/exterior-day.jpg", alt: "Winchester Pack & Ship — daytime storefront" },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setPrev(current);
      setFading(true);
      setCurrent((c) => (c + 1) % photos.length);
      setTimeout(() => { setPrev(null); setFading(false); }, 1000);
    }, 5000);
    return () => clearInterval(id);
  }, [current]);

  function goTo(i: number) {
    if (i === current) return;
    setPrev(current);
    setFading(true);
    setCurrent(i);
    setTimeout(() => { setPrev(null); setFading(false); }, 1000);
  }

  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center overflow-hidden">
      {/* Previous photo (fades out) */}
      {prev !== null && (
        <Image
          key={`prev-${prev}`}
          src={photos[prev].src}
          alt={photos[prev].alt}
          fill
          className="object-cover object-center -z-20 transition-opacity duration-1000"
          style={{ opacity: fading ? 0 : 1 }}
          priority
        />
      )}

      {/* Current photo (fades in) */}
      <Image
        key={`curr-${current}`}
        src={photos[current].src}
        alt={photos[current].alt}
        fill
        className="object-cover object-center -z-20 transition-opacity duration-1000"
        style={{ opacity: fading ? 0 : 1 }}
        priority
      />

      {/* Dark overlay */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-navy-950/72" />

      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-400/10 px-4 py-1.5 text-xs font-medium text-amber-300 uppercase tracking-widest backdrop-blur-sm">
            Local Shipping Experts
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-red-400/40 bg-red-500/10 px-4 py-1.5 text-xs font-semibold text-red-300 uppercase tracking-widest backdrop-blur-sm">
            🏡 Local & Family Owned
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none">
            Winchester
          </p>
          <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-amber-400 leading-none">
            Pack &amp; Ship
          </p>
        </div>

        <div className="flex items-center justify-center gap-4">
          <div className="h-px w-16 bg-white/20" />
          <span className="text-xs font-semibold uppercase tracking-widest text-white/50">Winchester, VA</span>
          <div className="h-px w-16 bg-white/20" />
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
          Pack, Ship, Print &amp; More{" "}
          <span className="text-amber-400">in Winchester, VA</span>
        </h1>

        <p className="text-lg sm:text-xl text-white/80 max-w-xl mx-auto leading-relaxed">
          Helpful local service for shipping, packing, private mailboxes, printing, and everyday document needs — all at one welcoming neighborhood shop.
        </p>

        <p className="text-sm text-white/50 italic">
          Don&apos;t see what you need? Ask us — if we don&apos;t do it yet, we&apos;ll find a solution.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
          <a
            href="#contact"
            className="rounded-full bg-amber-400 px-8 py-3.5 text-sm font-semibold text-zinc-950 hover:bg-amber-300 transition-colors"
          >
            Get in Touch
          </a>
          <a
            href="#services"
            className="rounded-full border border-white/30 px-8 py-3.5 text-sm font-semibold text-white hover:border-white/60 hover:bg-white/10 transition-colors backdrop-blur-sm"
          >
            Our Services
          </a>
        </div>
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <div className="flex gap-2">
          {photos.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Show photo ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "w-6 bg-amber-400" : "w-1.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
