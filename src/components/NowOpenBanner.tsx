"use client";

import { useState, useEffect } from "react";

const DISMISSED_KEY = "now-open-banner-dismissed";

export default function NowOpenBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(DISMISSED_KEY)) {
      setVisible(true);
    }
  }, []);

  function dismiss() {
    localStorage.setItem(DISMISSED_KEY, "1");
    setVisible(false);
  }

  if (!visible) return null;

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
