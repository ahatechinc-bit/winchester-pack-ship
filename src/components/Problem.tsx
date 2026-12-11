const pains = [
  {
    emoji: "🤔",
    title: "Shipping Feels Complicated",
    description:
      "Too many options, too many sites, too many price comparisons. You end up guessing — and overpaying.",
  },
  {
    emoji: "📦",
    title: "Packaging & Shipping Disclaimer",
    description:
      "For the best protection, we recommend professional packaging. Shipments packed by customers may have limited eligibility for damage claims depending on the carrier's policies. All claims are subject to the carrier's terms and conditions.",
  },
  {
    emoji: "🚗",
    title: "Running Across Town",
    description:
      "Shipping here, printing there, mailbox somewhere else. Three separate stops for what should take twenty minutes.",
  },
];

export default function Problem() {
  return (
    <section className="py-20 px-6 border-b border-navy-200 bg-white dark:border-navy-700 dark:bg-navy-950">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white">
            Shipping Shouldn&apos;t Be This Hard
          </h2>
          <p className="text-gray-500 dark:text-zinc-400">Sound familiar?</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {pains.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-navy-200 bg-navy-50 p-7 flex flex-col gap-4 text-center dark:border-navy-700 dark:bg-navy-900"
            >
              <span className="text-4xl">{p.emoji}</span>
              <h3 className="text-lg font-semibold text-navy-900 dark:text-white">{p.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed dark:text-zinc-400">
                {p.description}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-base font-semibold text-amber-600 dark:text-amber-400">
          We built Winchester Pack &amp; Ship to fix all of this. One store.
          Every service. One stop. Done right.
        </p>
      </div>
    </section>
  );
}
