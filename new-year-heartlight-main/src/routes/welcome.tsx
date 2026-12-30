import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Countdown } from "@/components/love/Countdown";
import { Ornament } from "@/components/love/Ornament";
import { chapters, personal } from "@/lib/personal";

export const Route = createFileRoute("/welcome")({
  head: () => ({
    meta: [
      { title: "Welcome — LOVEGURU" },
      { name: "description", content: "A romantic New Year surprise, made with love: questions, memories, a letter, a song and a midnight wish." },
      { property: "og:title", content: "Welcome — LOVEGURU" },
      { property: "og:description", content: "A romantic New Year surprise, made with love: questions, memories, a letter, a song and a midnight wish." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Welcome,
});

function Welcome() {
  const journey = chapters.slice(2);

  return (
    <main className="relative z-10">
      <section className="mx-auto flex min-h-[calc(100svh-6rem)] w-full max-w-6xl flex-col items-center justify-center px-5 pb-16 text-center">
        <div className="relative w-full max-w-xl">
          <div aria-hidden="true" className="halo absolute -inset-10 -z-10 rounded-full sm:-inset-20" />
          <div className="arch rise border border-gold bg-card/65 p-2 shadow-petal backdrop-blur-sm">
            <div className="arch border border-gold-soft px-6 pb-12 pt-24 sm:px-12 sm:pb-16 sm:pt-32">
              <p className="rise font-sans text-[0.66rem] uppercase tracking-[0.38em] text-gold-deep [animation-delay:200ms]">
                A New Year surprise · {personal.newYear}
              </p>
              <p className="rise mt-8 font-script text-4xl text-primary [animation-delay:500ms] sm:text-5xl">
                for {personal.petName},
              </p>
              <h1 className="shimmer font-serif text-7xl font-light leading-none [animation-delay:800ms] sm:text-8xl">
                {personal.recipientName}
              </h1>
              <Ornament className="rise mt-8 [animation-delay:1100ms]" />
              <p className="rise mx-auto mt-8 max-w-sm font-serif text-lg italic leading-relaxed text-muted-foreground [animation-delay:1300ms] sm:text-xl">
                {personal.welcomeLine}
              </p>
              <p className="rise mt-6 font-script text-3xl text-foreground [animation-delay:1500ms]">
                — {personal.senderName}
              </p>
              <div className="rise mt-10 [animation-delay:1700ms]">
                <Link to="/questions" className="btn-love group">
                  Begin our story
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="rise mt-12 [animation-delay:2000ms]">
          <Countdown />
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl px-5 pb-24 sm:px-8">
        <div className="text-center">
          <p className="font-script text-4xl text-primary">what awaits you</p>
          <h2 className="mt-1 font-serif text-4xl font-light text-foreground sm:text-5xl">
            Five little chapters
          </h2>
          <Ornament className="mt-6" />
        </div>

        <ol className="mt-12 border-t border-border">
          {journey.map((c) => (
            <li key={c.to} className="border-b border-border">
              <Link
                to={c.to}
                className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-4 px-2 py-6 transition-colors hover:bg-card/60 sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:px-5 sm:py-7"
              >
                <span className="font-serif text-xl italic text-gold-deep sm:text-2xl">{c.numeral}</span>
                <span className="min-w-0 text-left">
                  <span className="block font-serif text-2xl text-foreground sm:text-3xl">{c.title}</span>
                  <span className="mt-1 block font-serif text-base italic text-muted-foreground">
                    {c.blurb}
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-gold-deep transition-transform group-hover:translate-x-1.5" />
              </Link>
            </li>
          ))}
        </ol>

        <p className="mt-14 text-center font-script text-3xl text-muted-foreground">
          made with love, only for you
        </p>
      </section>
    </main>
  );
}
