import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";

import { ChapterHeading, ChapterNav } from "@/components/love/Chapter";
import { Heart } from "@/components/love/Ornament";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { memories } from "@/lib/personal";

export const Route = createFileRoute("/memories")({
  head: () => ({
    meta: [
      { title: "Memories — LOVEGURU" },
      { name: "description", content: "A gallery of the days worth keeping." },
      { property: "og:title", content: "Memories — LOVEGURU" },
      { property: "og:description", content: "A gallery of the days worth keeping." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Memories,
});

const tilts = ["sm:-rotate-2", "sm:rotate-1", "sm:-rotate-1", "sm:rotate-2", "sm:-rotate-1", "sm:rotate-1"];

function Photo({ src, caption, eager = false }: { src: string; caption: string; eager?: boolean }) {
  return src ? (
    <img
      src={src}
      alt={caption}
      loading={eager ? "eager" : "lazy"}
      className="aspect-[4/3] w-full object-cover object-center"
    />
  ) : (
    <span className="photo-blank flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 text-gold-deep">
      <Heart className="h-5 w-5 text-primary" />
      <span className="font-sans text-[0.62rem] uppercase tracking-[0.3em]">Your photograph</span>
    </span>
  );
}

function Memories() {
  const [open, setOpen] = useState<number | null>(null);
  const active = open === null ? undefined : memories[open];
  const step = (by: number) =>
    setOpen((i) => (i === null ? i : (i + by + memories.length) % memories.length));

  return (
    <main className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-20 pt-4 sm:px-8">
      <ChapterHeading index={3} />

      <ul className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {memories.map((m, i) => (
          <li key={i} className="rise" style={{ animationDelay: `${200 + i * 120}ms` }}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open memory ${i + 1}`}
              className={`photo-frame block w-full p-3 pb-5 text-center hover:rotate-0 hover:-translate-y-1.5 ${tilts[i % tilts.length] ?? ""}`}
            >
              <Photo src={m.src} caption={m.caption} />
              <span className="mt-4 block font-hand text-2xl text-foreground">{m.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[92svh] max-w-lg overflow-y-auto border-gold-soft bg-card p-5 sm:p-6">
          {active && open !== null ? (
            <div key={open} className="rise text-center">
              <div className="mx-auto w-full">
                <Photo src={active.src} caption={active.caption} eager />
              </div>
              <DialogTitle className="mt-5 font-hand text-3xl font-medium text-foreground">
                {active.caption}
              </DialogTitle>
              <DialogDescription className="sr-only">
                Memory {open + 1} of {memories.length}
              </DialogDescription>
              <div className="mt-6 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
                <button type="button" onClick={() => step(-1)} aria-label="Previous memory" className="btn-quiet px-4">
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <p className="font-serif text-lg italic text-muted-foreground">
                  {open + 1} of {memories.length}
                </p>
                <button type="button" onClick={() => step(1)} aria-label="Next memory" className="btn-quiet px-4">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      <ChapterNav index={3} />
    </main>
  );
}
