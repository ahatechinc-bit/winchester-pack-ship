const guarantees = [
  {
    icon: "🛡️",
    title: "Professional Packing, Handled with Care",
    description:
      "If we pack your shipment and it arrives damaged, we'll work with you on the claim process — start to finish. No runaround.",
  },
  {
    icon: "💰",
    title: "We Compare Rates for You",
    description:
      "We look up options across carriers so you can see the prices and choose what works best for your budget and timeline.",
  },
  {
    icon: "⚡",
    title: "Same-Day Shipping*",
    description:
      "Drop off by 3 PM and your package ships today. You get a tracking number before you walk out the door. *Subject to carrier timing.",
  },
];

export default function Guarantees() {
  return (
    <section className="py-20 px-6 border-b border-navy-200 bg-white dark:border-navy-700 dark:bg-navy-950">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            How We Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white">
            Clear Options. Helpful Support.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {guarantees.map((g) => (
            <div
              key={g.title}
              className="rounded-2xl border-2 border-navy-200 bg-white p-7 flex flex-col gap-4 hover:border-amber-400/60 transition-colors duration-200 dark:border-navy-700 dark:bg-navy-900 dark:hover:border-amber-400/50"
            >
              <span className="text-4xl">{g.icon}</span>
              <h3 className="text-lg font-semibold text-navy-900 dark:text-white">{g.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed dark:text-zinc-400">
                {g.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
