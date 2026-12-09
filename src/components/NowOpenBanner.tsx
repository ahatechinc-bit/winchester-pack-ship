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
    <div className="relative z-50 bg-navy-900 dark:bg-navy-950 text-white px-6 py-3 text-center text-sm">
      <div className="mx-auto max-w-6xl flex items-center justify-center gap-3">
        <span className="text-xl">🎉</span>
        <p className="font-medium">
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
          {" "}· Walk-ins welcome, no appointment needed.
        </p>
        <button
          onClick={dismiss}
          aria-label="Dismiss"
          className="ml-2 shrink-0 text-white/60 hover:text-white transition-colors text-lg leading-none"
        >
          ×
        </button>
      </div>
    </div>
  );
}
