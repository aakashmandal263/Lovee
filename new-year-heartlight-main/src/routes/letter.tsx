import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { ChapterHeading, ChapterNav } from "@/components/love/Chapter";
import { letter, personal } from "@/lib/personal";

export const Route = createFileRoute("/letter")({
  head: () => ({
    meta: [
      { title: "The Letter — LOVEGURU" },
      { name: "description", content: "A letter, written by hand, only for you." },
      { property: "og:title", content: "The Letter — LOVEGURU" },
      { property: "og:description", content: "A letter, written by hand, only for you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Letter,
});

const total = letter.paragraphs.reduce((n, p) => n + p.length, 0);
const starts = letter.paragraphs.map((_, i) =>
  letter.paragraphs.slice(0, i).reduce((n, p) => n + p.length, 0),
);

function Letter() {
  const [count, setCount] = useState(0);
  const [run, setRun] = useState(0);
  const done = count >= total;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(total);
      return;
    }
    setCount(0);
    const id = window.setInterval(() => {
      setCount((c) => {
        if (c >= total) {
          window.clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, 18);
    return () => window.clearInterval(id);
  }, [run]);

  return (
    <main className="relative z-10 mx-auto w-full max-w-3xl px-5 pb-20 pt-4 sm:px-8">
      <ChapterHeading index={4} />

      <article className="paper rise mt-10 rounded-[0.5rem] px-6 py-12 [animation-delay:300ms] sm:px-16 sm:py-16">
        <p className="font-script text-4xl text-primary sm:text-5xl">{letter.greeting}</p>

        <div className="mt-8 space-y-6 font-hand text-2xl leading-relaxed text-foreground sm:text-[1.7rem]">
          {letter.paragraphs.map((p, i) => {
            const shown = Math.max(0, Math.min(p.length, count - (starts[i] ?? 0)));
            const typing = shown > 0 && shown < p.length;
            return (
              <p key={i}>
                <span className="sr-only">{p}</span>
                <span aria-hidden="true">
                  {p.slice(0, shown)}
                  {typing ? <span className="caret" /> : null}
                  <span className="invisible">{p.slice(shown)}</span>
                </span>
              </p>
            );
          })}
        </div>

        <div
          className={`mt-10 text-right transition-opacity duration-1000 ${done ? "opacity-100" : "opacity-0"}`}
        >
          <p className="font-hand text-2xl text-muted-foreground">{letter.closing}</p>
          <p className="mt-1 font-script text-4xl text-primary">{personal.senderName}</p>
        </div>
      </article>

      <div className="mt-8 text-center">
        {done ? (
          <button type="button" onClick={() => setRun((r) => r + 1)} className="btn-quiet">
            Read it again
          </button>
        ) : (
          <button type="button" onClick={() => setCount(total)} className="btn-quiet">
            Show the whole letter
          </button>
        )}
      </div>

      <ChapterNav index={4} />
    </main>
  );
}
