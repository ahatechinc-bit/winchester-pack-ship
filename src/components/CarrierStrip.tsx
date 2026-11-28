const highlights = [
  { icon: "📦", label: "Shipping", sub: "Domestic & International" },
  { icon: "🎁", label: "Packing",  sub: "Professional & Secure" },
  { icon: "🖨️", label: "Printing", sub: "Fast Turnaround" },
  { icon: "📬", label: "Mailbox",  sub: "Real Street Address" },
];

export default function CarrierStrip() {
  return (
    <div className="border-y border-navy-200 bg-navy-50 py-5 px-6 dark:border-navy-700 dark:bg-navy-900/60">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-zinc-500">
          Everything you need
        </span>
        <div className="flex items-center gap-4 flex-wrap justify-center">
          {highlights.map((h) => (
            <div
              key={h.label}
              className="flex flex-col items-center gap-0.5 rounded-xl px-6 py-2 border-2 border-navy-200 bg-white dark:border-navy-700 dark:bg-navy-900"
            >
              <span className="text-xl">{h.icon}</span>
              <span className="text-sm font-black tracking-tight text-navy-900 dark:text-white">
                {h.label}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 dark:text-zinc-500">
                {h.sub}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
