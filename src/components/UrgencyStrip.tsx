export default function UrgencyStrip() {
  return (
    <div className="bg-amber-400 px-6 pt-3 pb-2">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10 text-zinc-950 text-sm font-semibold">
        <span className="flex items-center gap-2">
          ⚡ <strong>Drop off by 3 PM* — it ships today.</strong>
        </span>
        <span className="hidden sm:block text-zinc-700">|</span>
        <span className="flex items-center gap-2">
          🕙 <span>Open Mon – Fri 10am–6pm &nbsp;·&nbsp; Sat 12pm–4pm</span>
        </span>
      </div>
      <p className="mx-auto max-w-6xl text-center text-[10px] text-zinc-700 mt-1">
        *Subject to carrier pickup schedules. Same-day shipping not guaranteed on all services.
      </p>
    </div>
  );
}
