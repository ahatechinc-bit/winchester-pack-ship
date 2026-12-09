"use client";

import { useEffect, useState } from "react";

function getIsOpen(): boolean {
  const now = new Date();
  const et = new Date(now.toLocaleString("en-US", { timeZone: "America/New_York" }));
  const day = et.getDay(); // 0=Sun … 6=Sat
  const mins = et.getHours() * 60 + et.getMinutes();
  if (day >= 1 && day <= 5) return mins >= 600 && mins < 1080; // Mon–Fri 10am–6pm
  if (day === 6) return mins >= 600 && mins < 840;              // Sat 10am–2pm
  return false;
}

export default function OpenBadge() {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    setOpen(getIsOpen());
    const id = setInterval(() => setOpen(getIsOpen()), 60_000);
    return () => clearInterval(id);
  }, []);

  if (open === null) return null;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
        open
          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
          : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          open ? "bg-green-500 animate-pulse" : "bg-red-500"
        }`}
      />
      {open ? "Open Now" : "Closed"}
    </span>
  );
}
