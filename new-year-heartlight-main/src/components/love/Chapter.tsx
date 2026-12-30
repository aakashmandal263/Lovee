import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { chapters } from "@/lib/personal";
import { Ornament } from "./Ornament";

/** Title block shared by every chapter. */
export function ChapterHeading({ index }: { index: number }) {
  const chapter = chapters[index];
  if (!chapter) return null;

  return (
    <header className="rise text-center">
      <p className="font-sans text-[0.68rem] uppercase tracking-[0.36em] text-gold-deep">
        Chapter {chapter.numeral} of {chapters[chapters.length - 1]?.numeral}
      </p>
      <p className="mt-5 font-script text-3xl text-primary sm:text-4xl">{chapter.whisper}</p>
      <h1 className="mt-1 font-serif text-5xl font-light leading-tight text-foreground sm:text-6xl">
        {chapter.title}
      </h1>
      <Ornament className="mt-6" />
    </header>
  );
}

/** Previous / next links, derived from the chapter list. */
export function ChapterNav({ index }: { index: number }) {
  const prev = chapters[index - 1];
  const next = chapters[index + 1];

  return (
    <nav
      aria-label="Chapter navigation"
      className="mt-12 grid w-full grid-cols-2 items-center gap-4"
    >
      {prev ? (
        <Link to={prev.to} className="btn-quiet min-w-0 justify-self-start">
          <ArrowLeft className="h-4 w-4 shrink-0" />
          <span className="truncate">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link to={next.to} className="btn-love min-w-0 justify-self-end">
          <span className="truncate">{next.title}</span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </Link>
      ) : (
        <Link to="/" className="btn-love min-w-0 justify-self-end">
          <span className="truncate">Begin again</span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </Link>
      )}
    </nav>
  );
}
