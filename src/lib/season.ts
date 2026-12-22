export type Season = "christmas" | "newyear" | null;

export function easternNow(now = new Date()): Date {
  return new Date(now.toLocaleString("en-US", { timeZone: "America/New_York" }));
}

// Christmas: Dec 1-26. New Year: Dec 27 - Jan 2.
export function getSeason(et = easternNow()): Season {
  const month = et.getMonth() + 1;
  const date = et.getDate();
  if (month === 12) return date <= 26 ? "christmas" : "newyear";
  if (month === 1 && date <= 2) return "newyear";
  return null;
}
