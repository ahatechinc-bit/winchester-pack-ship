"use client";

import { useState, useEffect } from "react";
import { easternNow, getSeason, type Season } from "@/lib/season";

const NOW_OPEN_KEY = "now-open-banner-dismissed";

export default function NowOpenBanner() {
  const [visible, setVisible] = useState(false);
  const [holiday, setHoliday] = useState<Season>(null);
  const [dismissKey, setDismissKey] = useState(NOW_OPEN_KEY);

  useEffect(() => {
    const now = easternNow();
    const season = getSeason(now);
    // The Christmas banner starts Dec 17, later than the snow
    const active = season === "christmas" && now.getDate() < 17 ? null : season;
    const key = active ? `${active}-hours-banner-dismissed` : NOW_OPEN_KEY;
    setHoliday(active);
    setDismissKey(key);
    if (!localStorage.getItem(key)) setVisible(true);
  }, []);

  function dismiss() {
    localStorage.setItem(dismissKey, "1");
    setVisible(false);
  }

  if (!visible) return null;

  if (holiday) {
    return (
      <div className="relative z-50 bg-red-900 dark:bg-red-950 text-white px-4 py-2.5">
        <div className="mx-auto max-w-6xl flex items-start sm:items-center justify-between gap-2">
          <div className="flex items-start sm:items-center gap-2 flex-1 min-w-0">
            <span className="text-lg shrink-0 mt-0.5 sm:mt-0">{holiday === "christmas" ? "🎄" : "🎊"}</span>
            <p className="text-xs sm:text-sm text-left">
              <span className="text-amber-300 font-bold">Holiday Hours — </span>
              <span className="font-medium">
                {holiday === "christmas" && "Christmas Eve Dec 24: 10am–2pm · Dec 25–26: Closed · "}
                New Year&apos;s Eve Dec 31: 10am–2pm · Jan 1–2: Closed
              </span>
            </p>
          </div>
          <button
            onClick={dismiss}
            aria-label="Dismiss"
            className="shrink-0 text-white/60 hover:text-white transition-colors text-xl leading-none"
          >
            ×
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-50 bg-navy-900 dark:bg-navy-950 text-white px-4 py-2.5 text-center text-sm">
      <div className="mx-auto max-w-6xl flex items-start sm:items-center justify-between gap-2">
        <div className="flex items-start sm:items-center gap-2 flex-1 min-w-0">
          <span className="text-lg shrink-0 mt-0.5 sm:mt-0">🎉</span>
          <p className="font-medium text-xs sm:text-sm text-left sm:text-center">
            <span className="text-amber-400 font-bold">We&apos;re Now Open!</span>
            {" "}Come visit us at{" "}
            <a
              href="https://maps.google.com/?q=2261+Valley+Ave+Winchester+VA+22601"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-amber-400 transition-colors"
            >
              2261 Valley Ave, Winchester, VA
            </a>
            <span className="hidden sm:inline"> · Walk-ins welcome, no appointment needed.</span>
          </p>
        </div>
        <button
          onClick={dismiss}
          aria-label="Dismiss"
          className="shrink-0 text-white/60 hover:text-white transition-colors text-xl leading-none"
        >
          ×
        </button>
      </div>
    </div>
  );
}
