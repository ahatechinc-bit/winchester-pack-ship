const pains = [
  {
    emoji: "🤝",
    title: "Not Sure Where to Start? We'll Help.",
    description:
      "Tell us what you're sending and when it needs to arrive. We'll explain the available options and prices so you can choose what works for you.",
  },
  {
    emoji: "📦",
    title: "Packaging & Shipping Disclaimer",
    description:
      "For the best protection, we recommend professional packaging. Shipments packed by customers may have limited eligibility for damage claims depending on the carrier's policies. All claims are subject to the carrier's terms and conditions.",
  },
  {
    emoji: "🏪",
    title: "More Done in One Friendly Stop",
    description:
      "Bring in a package, a print job, or a mailbox question. We'll do our best to help you take care of it here on Valley Avenue.",
  },
];

export default function Problem() {
  return (
    <section className="py-20 px-6 border-b border-navy-200 bg-white dark:border-navy-700 dark:bg-navy-950">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white">
            Shipping Help, Right Around the Corner
          </h2>
          <p className="text-gray-500 dark:text-zinc-400">We make it easy — no guessing, no runaround.</p>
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
          One welcoming store on Valley Avenue. Every service you need. Walk in anytime.
        </p>
      </div>
    </section>
  );
}
