import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Pause, Play, RotateCcw } from "lucide-react";
import { useState } from "react";

import { Fireworks } from "@/components/love/Fireworks";
import { Heart } from "@/components/love/Ornament";
import { Countdown, useArrived } from "@/components/love/Countdown";
import { Petals } from "@/components/love/Petals";
import { personal } from "@/lib/personal";

export const Route = createFileRoute("/finale")({
  head: () => ({
    meta: [
      { title: "Midnight — LOVEGURU" },
      { name: "description", content: "A New Year wish, saved for last." },
      { property: "og:title", content: "Midnight — LOVEGURU" },
      { property: "og:description", content: "A New Year wish, saved for last." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Finale,
});

function Finale() {
  const [paused, setPaused] = useState(false);
  const arrived = useArrived();

  if (!arrived) {
    return (
      <main className="relative z-10 mx-auto max-w-2xl px-5 py-20 text-center">
        <h1 className="mb-8 font-serif text-4xl text-foreground">Wait for midnight with me</h1>
        {arrived === false ? <Countdown /> : null}
        <Link to="/music" className="btn-quiet mt-10 inline-flex">
          Back to our song
        </Link>
      </main>
    );
  }

  return (
    <main className="relative z-10 px-3 pb-8 sm:px-6">
      <section className="night relative mx-auto flex min-h-[calc(100svh-7.5rem)] w-full max-w-6xl flex-col items-center justify-center overflow-hidden rounded-[2rem] px-5 py-16 text-center text-primary-foreground sm:py-20">
        <Fireworks paused={paused} />
        <Petals contained />

        <div className="relative z-10 flex w-full max-w-2xl flex-col items-center">
          <p className="rise font-sans text-[0.66rem] uppercase tracking-[0.38em] text-gold">
            Chapter VII · Midnight
          </p>

          <div className="rise mt-8 [animation-delay:300ms]">
            <Heart className="heart-glow h-16 w-16 text-rose sm:h-20 sm:w-20" />
          </div>

          <h1 className="mt-6">
            <span className="rise block font-script text-5xl text-gold-soft [animation-delay:600ms] sm:text-7xl">
              {personal.finale.greeting}
            </span>
            <span className="shimmer-gold block font-serif text-8xl font-light leading-none [animation-delay:900ms] sm:text-[11rem]">
              {personal.newYear}
            </span>
          </h1>

          <p className="rise mt-4 font-serif text-4xl font-light [animation-delay:1300ms] sm:text-5xl">
            {personal.recipientName}
          </p>

          <div aria-hidden="true" className="rise mt-7 flex items-center gap-4 [animation-delay:1500ms]">
            <span className="h-px w-16 bg-linear-to-r from-transparent to-gold sm:w-24" />
            <Heart className="h-3 w-3 text-gold" />
            <span className="h-px w-16 bg-linear-to-l from-transparent to-gold sm:w-24" />
          </div>

          <p className="rise mx-auto mt-7 max-w-xl font-serif text-xl italic leading-relaxed text-blush [animation-delay:1700ms] sm:text-2xl">
            {personal.finale.message}
          </p>
          <p className="rise mt-6 font-hand text-2xl text-gold-soft [animation-delay:1900ms]">
            {personal.finale.closing}
          </p>
          <p className="rise font-script text-4xl text-gold-soft [animation-delay:2000ms]">
            {personal.senderName}
          </p>

          <div className="rise mt-10 flex flex-wrap items-center justify-center gap-3 [animation-delay:2300ms]">
            <Link to="/music" className="finale-btn">
              <ArrowLeft className="h-4 w-4" />
              Our Song
            </Link>
            <Link to="/" className="finale-btn finale-btn-solid">
              <RotateCcw className="h-4 w-4" />
              Begin again
            </Link>
            <button type="button" onClick={() => setPaused((p) => !p)} className="finale-btn">
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              {paused ? "Play fireworks" : "Pause fireworks"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
