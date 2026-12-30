import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Pause, Play, Volume2, VolumeX } from "lucide-react";

import { ChapterHeading, ChapterNav } from "@/components/love/Chapter";
import { useMusic } from "@/components/love/SurpriseProvider";
import { Slider } from "@/components/ui/slider";
import { song } from "@/lib/personal";

export const Route = createFileRoute("/music")({
  head: () => ({
    meta: [
      { title: "Our Song — LOVEGURU" },
      { name: "description", content: "Press play, close your eyes." },
      { property: "og:title", content: "Our Song — LOVEGURU" },
      { property: "og:description", content: "Press play, close your eyes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Music,
});

function clock(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function Music() {
  const m = useMusic();
  const coverUrl = m.youtubeId ? `https://i.ytimg.com/vi/${m.youtubeId}/hqdefault.jpg` : null;

  return (
    <main className="relative z-10 mx-auto w-full max-w-3xl px-5 pb-20 pt-4 sm:px-8">
      <ChapterHeading index={5} />

      <section className="rise mt-10 rounded-[2rem] border border-gold-soft bg-card/70 px-6 py-10 text-center shadow-petal backdrop-blur-sm [animation-delay:300ms] sm:px-12 sm:py-14">
        <div
          aria-hidden="true"
          className={`vinyl relative mx-auto flex h-48 w-48 items-center justify-center rounded-full sm:h-60 sm:w-60 ${m.playing ? "is-playing" : ""}`}
        >
          {coverUrl ? (
            <img
              src={coverUrl}
              alt=""
              className="h-20 w-20 rounded-full border-2 border-gold object-cover shadow-md sm:h-24 sm:w-24"
            />
          ) : null}
        </div>

        <h2 className="mt-9 font-serif text-4xl text-foreground">{song.title}</h2>
        <p className="mt-1 font-serif text-lg italic text-muted-foreground">{song.artist}</p>

        {m.hasSong ? null : (
          <p className="mx-auto mt-5 max-w-sm rounded-full border border-border px-5 py-2 font-sans text-[0.65rem] uppercase tracking-[0.26em] text-muted-foreground">
            No song has been added yet
          </p>
        )}

        {m.error && m.externalUrl ? (
          <p className="mx-auto mt-5 max-w-sm rounded-full border border-border px-5 py-2 font-sans text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">
            Could not load inline player —{" "}
            <a
              href={m.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-foreground"
            >
              play on YouTube
            </a>
          </p>
        ) : null}

        <div className="mx-auto mt-8 max-w-md">
          <Slider
            aria-label="Song progress"
            min={0}
            max={m.duration || 1}
            step={1}
            value={[Math.min(m.current, m.duration || 1)]}
            onValueChange={(v) => m.seek(v[0] ?? 0)}
            disabled={!m.hasSong || m.duration === 0}
          />
          <div className="mt-2 grid grid-cols-2 font-sans text-xs tabular-nums tracking-[0.14em] text-muted-foreground">
            <span className="text-left" data-testid="song-current">
              {clock(m.current)}
            </span>
            <span className="text-right" data-testid="song-duration">
              {clock(m.duration)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={m.toggle}
          disabled={!m.hasSong}
          aria-label={m.playing ? "Pause" : "Play"}
          className="btn-love mx-auto mt-6 h-16 w-16 p-0"
        >
          {m.playing ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
        </button>

        {m.loading ? (
          <p className="mt-3 font-sans text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">
            Loading player…
          </p>
        ) : null}

        <div className="mx-auto mt-8 grid max-w-60 grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
          <button
            type="button"
            onClick={m.toggleMute}
            disabled={!m.hasSong}
            aria-label={m.muted ? "Unmute" : "Mute"}
            className="flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary disabled:opacity-45"
          >
            {m.muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <Slider
            aria-label="Volume"
            min={0}
            max={100}
            step={1}
            value={[m.muted ? 0 : Math.round(m.volume * 100)]}
            onValueChange={(v) => m.setVolume((v[0] ?? 0) / 100)}
            disabled={!m.hasSong}
          />
        </div>

        <p className="mt-8 font-script text-2xl text-primary">
          it keeps playing as you turn the page
        </p>

        {m.externalUrl ? (
          <a
            href={m.externalUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 font-sans text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Listen on YouTube
            <ExternalLink className="h-3 w-3" />
          </a>
        ) : null}
      </section>

      <ChapterNav index={5} />
    </main>
  );
}
