"use client";

import { useEffect, useState } from "react";

type StoreStatus = { open: true; closeTime: string } | { open: false };

function getStatus(): StoreStatus {
  const now = new Date();
  const et = new Date(now.toLocaleString("en-US", { timeZone: "America/New_York" }));
  const day = et.getDay();
  const mins = et.getHours() * 60 + et.getMinutes();

  if (day >= 1 && day <= 5 && mins >= 600 && mins < 1080) return { open: true, closeTime: "6 PM" };
  if (day === 6 && mins >= 720 && mins < 960)              return { open: true, closeTime: "4 PM" };
  return { open: false };
}

export default function OpenBadge() {
  const [status, setStatus] = useState<StoreStatus | null>(null);

  useEffect(() => {
    setStatus(getStatus());
    const id = setInterval(() => setStatus(getStatus()), 60_000);
    return () => clearInterval(id);
  }, []);

  if (status === null) return null;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
        status.open
          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
          : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status.open ? "bg-green-500 animate-pulse" : "bg-red-500"
        }`}
      />
      {status.open ? `Open · Closes ${status.closeTime}` : "Closed"}
    </span>
  );
}
