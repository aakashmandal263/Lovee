import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Heart, Ornament } from "@/components/love/Ornament";
import { personal } from "@/lib/personal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "An invitation — LOVEGURU" },
      { name: "description", content: "A sealed New Year invitation is waiting to be opened." },
      { property: "og:title", content: "An invitation — LOVEGURU" },
      { property: "og:description", content: "A sealed New Year invitation is waiting to be opened." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Invitation,
});

function Invitation() {
  const [stage, setStage] = useState<"closed" | "opening" | "card">("closed");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const open = () => {
    if (stage !== "closed") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage("card");
      return;
    }
    setStage("opening");
    timer.current = window.setTimeout(() => setStage("card"), 2300);
  };

  return (
    <main className="relative z-10 mx-auto flex min-h-[calc(100svh-6rem)] w-full max-w-3xl flex-col items-center justify-center px-5 pb-16 text-center">
      {stage === "card" ? (
        <div className="rise w-full max-w-lg rounded-[1.75rem] border border-gold bg-card/80 p-2 shadow-petal backdrop-blur-sm">
          <div className="rounded-[1.35rem] border border-gold-soft px-6 py-14 sm:px-12 sm:py-16">
            <p className="rise font-sans text-[0.66rem] uppercase tracking-[0.38em] text-gold-deep [animation-delay:200ms]">
              You are invited
            </p>
            <p className="rise mt-7 font-script text-4xl text-primary [animation-delay:450ms]">
              {personal.petName},
            </p>
            <h1 className="shimmer font-serif text-7xl font-light leading-none [animation-delay:700ms] sm:text-8xl">
              {personal.recipientName}
            </h1>
            <Ornament className="rise mt-7 [animation-delay:950ms]" />
            <p className="rise mx-auto mt-7 max-w-sm font-serif text-xl italic leading-relaxed text-muted-foreground [animation-delay:1150ms]">
              {personal.invitation.message}
            </p>
            <p className="rise mt-6 font-sans text-[0.66rem] uppercase tracking-[0.34em] text-gold-deep [animation-delay:1300ms]">
              To welcome {personal.newYear}
            </p>
            <div className="rise mt-9 [animation-delay:1500ms]">
              <Link to="/welcome" className="btn-love group">
                Enter
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <>
          <p className="rise font-sans text-[0.66rem] uppercase tracking-[0.38em] text-gold-deep">
            {personal.invitation.eyebrow}
          </p>
          <h1 className="rise mt-5 font-serif text-4xl font-light text-foreground [animation-delay:200ms] sm:text-5xl">
            An invitation for {personal.recipientName}
          </h1>
          <p className="rise mt-2 font-script text-3xl text-primary [animation-delay:400ms]">
            {personal.invitation.whisper}
          </p>

          <div className="rise mt-20 flex w-full justify-center [animation-delay:600ms] sm:mt-24">
            <button
              type="button"
              onClick={open}
              aria-label="Open your invitation"
              className={`envelope ${stage === "opening" ? "is-open" : ""}`}
            >
              <span className="env-back" />
              <span className="env-letter">
                <span className="font-sans text-[0.55rem] uppercase tracking-[0.34em] text-gold-deep">
                  You are invited
                </span>
                <span className="font-script text-3xl text-primary sm:text-4xl">
                  {personal.recipientName}
                </span>
              </span>
              <span className="env-pocket" />
              <span className="env-flap" />
              <span className="env-seal">
                <Heart className="h-5 w-5" />
              </span>
            </button>
          </div>

          <p
            className="rise mt-10 font-sans text-[0.66rem] uppercase tracking-[0.34em] text-muted-foreground [animation-delay:900ms]"
            aria-live="polite"
          >
            {stage === "opening" ? "Opening…" : personal.invitation.hint}
          </p>
        </>
      )}
    </main>
  );
}
