"use client";

import { useEffect, useState } from "react";
import { getSeason, type Season } from "@/lib/season";

const CONFETTI_COLORS = ["#fbbf24", "#f87171", "#60a5fa", "#34d399", "#e879f9"];

export default function HolidayEffects() {
  const [season, setSeason] = useState<Season>(null);

  useEffect(() => {
    setSeason(getSeason());
    const id = setInterval(() => setSeason(getSeason()), 60_000);
    return () => clearInterval(id);
  }, []);

  if (!season) return null;

  return (
    <div aria-hidden className="holiday-effects pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {Array.from({ length: 36 }, (_, i) => (
        <span
          key={`${season}-${i}`}
          className="holiday-particle"
          style={{
            left: `${(i * 37) % 100}%`,
            animationDuration: `${8 + (i % 7)}s`,
            animationDelay: `-${(i * 1.3) % 14}s`,
            ...(season === "christmas"
              ? { color: "#dbeafe", fontSize: `${10 + (i % 4) * 4}px`, textShadow: "0 0 3px #3b82f6" }
              : { width: "7px", height: "12px", backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length] }),
          }}
        >
          {season === "christmas" ? "❄" : null}
        </span>
      ))}
    </div>
  );
}
