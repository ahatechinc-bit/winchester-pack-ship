import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center overflow-hidden">
      {/* Background photo */}
      <Image
        src="/images/exterior.jpg"
        alt="Winchester Pack & Ship storefront"
        fill
        className="object-cover object-center -z-20"
        priority
        quality={85}
      />
      {/* Dark overlay so text stays readable */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-navy-950/75" />

      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-400/10 px-4 py-1.5 text-xs font-medium text-amber-300 uppercase tracking-widest backdrop-blur-sm">
            Local Shipping Experts
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-red-400/40 bg-red-500/10 px-4 py-1.5 text-xs font-semibold text-red-300 uppercase tracking-widest backdrop-blur-sm">
            🏡 Local & Family Owned
          </div>
        </div>

        {/* Brand name */}
        <div className="space-y-1">
          <p className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none">
            Winchester
          </p>
          <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-amber-400 leading-none">
            Pack &amp; Ship
          </p>
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4">
          <div className="h-px w-16 bg-white/20" />
          <span className="text-xs font-semibold uppercase tracking-widest text-white/50">Winchester, VA</span>
          <div className="h-px w-16 bg-white/20" />
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
          Ship Anything,{" "}
          <span className="text-amber-400">Anywhere</span>
        </h1>

        <p className="text-lg sm:text-xl text-white/80 max-w-xl mx-auto leading-relaxed">
          Your trusted local store for shipping services, professional packing, printing, and private mailbox rental in Winchester, VA — fast, safe, and hassle-free.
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

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40 text-xs">
        <span>Scroll</span>
        <span className="animate-bounce">↓</span>
      </div>
    </section>
  );
}
