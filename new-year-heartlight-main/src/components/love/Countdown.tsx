import { useEffect, useState } from "react";

import { personal } from "@/lib/personal";

type Left = { days: number; hours: number; minutes: number; seconds: number } | "arrived";

function timeLeft(): Left {
  const diff = new Date(personal.countdownTarget).getTime() - Date.now();
  if (diff <= 0) return "arrived";
  const s = Math.floor(diff / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export function Countdown() {
  const [left, setLeft] = useState<Left | null>(null);

  useEffect(() => {
    setLeft(timeLeft());
    const id = window.setInterval(() => setLeft(timeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (left === "arrived") {
    return (
      <p className="font-script text-3xl text-primary sm:text-4xl">
        Happy New Year, {personal.recipientName}
      </p>
    );
  }

  const units = [
    { label: "days", value: left?.days },
    { label: "hours", value: left?.hours },
    { label: "minutes", value: left?.minutes },
    { label: "seconds", value: left?.seconds },
  ];

  return (
    <div>
      <p className="font-sans text-[0.65rem] uppercase tracking-[0.34em] text-gold-deep">
        Midnight of {personal.newYear} arrives in
      </p>
      <dl className="mt-4 flex justify-center gap-5 sm:gap-8" data-testid="countdown">
        {units.map((u) => (
          <div key={u.label} className="flex min-w-12 flex-col-reverse items-center">
            <dt className="mt-1 font-sans text-[0.6rem] uppercase tracking-[0.26em] text-muted-foreground">
              {u.label}
            </dt>
            <dd className="font-serif text-3xl tabular-nums text-foreground sm:text-4xl">
              {u.value === undefined ? "–" : String(u.value).padStart(2, "0")}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** null while loading, then true once midnight has passed. */
export function useArrived() {
  const [arrived, setArrived] = useState<boolean | null>(null);
  useEffect(() => {
    const preview = import.meta.env.DEV && window.location.search.includes("preview");
    const check = () => setArrived(preview || timeLeft() === "arrived");
    check();
    const id = window.setInterval(check, 1000);
    return () => window.clearInterval(id);
  }, []);
  return arrived;
}
