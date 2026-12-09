"use client";

import { useState, useEffect } from "react";

const DISMISSED_KEY = "cookie-notice-dismissed";

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(DISMISSED_KEY)) {
      setVisible(true);
    }
  }, []);

  function accept() {
    localStorage.setItem(DISMISSED_KEY, "1");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-navy-200 bg-white/95 backdrop-blur-sm dark:border-navy-700 dark:bg-navy-950/95 px-6 py-4 shadow-lg">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center gap-4 justify-between">
        <p className="text-xs text-gray-600 dark:text-zinc-400 leading-relaxed">
          🍪 We use cookies and local storage only to remember your preferences (like dark mode).
          We don&apos;t track you or share your data. See our{" "}
          <a href="/privacy" className="underline underline-offset-2 hover:text-navy-900 dark:hover:text-white transition-colors">
            Privacy Policy
          </a>{" "}
          for details.
        </p>
        <button
          onClick={accept}
          className="shrink-0 rounded-full bg-amber-400 px-5 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-300 transition-colors"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
