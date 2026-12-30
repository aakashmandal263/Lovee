import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

import { song } from "@/lib/personal";

type Answers = Record<string, string>;

type AnswersValue = {
  answers: Answers;
  choose: (questionId: string, option: string) => void;
};

type MusicValue = {
  hasSong: boolean;
  playing: boolean;
  loading: boolean;
  error: boolean;
  current: number;
  duration: number;
  volume: number;
  muted: boolean;
  youtubeId: string | null;
  externalUrl: string | null;
  toggle: () => void;
  seek: (seconds: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
};

type YTPlayerInstance = {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  setVolume: (volume: number) => void;
  mute: () => void;
  unMute: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
};

type YTGlobal = {
  Player: new (
    el: HTMLElement,
    options: {
      videoId: string;
      height?: string | number;
      width?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (e: { target: YTPlayerInstance }) => void;
        onStateChange?: (e: { data: number; target: YTPlayerInstance }) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
};

declare global {
  interface Window {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
  }
}

function getYouTubeId(url: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com") {
      const v = parsed.searchParams.get("v");
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const parts = parsed.pathname.split("/").filter(Boolean);
      if ((parts[0] === "embed" || parts[0] === "shorts") && parts[1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[1])) {
        return parts[1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

const AnswersContext = createContext<AnswersValue | null>(null);
const MusicContext = createContext<MusicValue | null>(null);

/** Keeps the chosen answers and the song alive while moving between screens. */
export function SurpriseProvider({ children }: { children: ReactNode }) {
  const [answers, setAnswers] = useState<Answers>({});
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("loveguru-answers") ?? "{}");
      setAnswers((prev) => ({ ...saved, ...prev }));
    } catch {
      /* storage unavailable */
    }
  }, []);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ytHostRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const pendingPlayRef = useRef(false);
  const volumeRef = useRef(0.8);
  const mutedRef = useRef(false);

  const youtubeId = getYouTubeId(song.src);
  const hasSong = song.src !== "";
  const externalUrl = youtubeId ? `https://www.youtube.com/watch?v=${youtubeId}` : null;

  const [playing, setPlaying] = useState(false);
  const [ytReady, setYtReady] = useState(false);
  const [error, setError] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.8);
  const [muted, setMuted] = useState(false);

  const readDuration = () => {
    const d = audioRef.current?.duration ?? 0;
    setDuration(Number.isFinite(d) ? d : 0);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || youtubeId) return;
    audio.volume = 0.8;
    if (audio.readyState >= 1) readDuration();
  }, [youtubeId]);

  useEffect(() => {
    if (!youtubeId || typeof window === "undefined") return;
    let cancelled = false;

    const createPlayer = () => {
      const host = ytHostRef.current;
      if (cancelled || !host || !window.YT?.Player || ytPlayerRef.current) return;
      host.innerHTML = "";
      const target = document.createElement("div");
      host.appendChild(target);
      ytPlayerRef.current = new window.YT.Player(target, {
        videoId: youtubeId,
        width: 200,
        height: 200,
        playerVars: {
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          controls: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (e) => {
            if (cancelled) return;
            const p = e.target;
            p.setVolume(Math.round(volumeRef.current * 100));
            if (mutedRef.current) p.mute();
            else p.unMute();
            const d = p.getDuration();
            if (Number.isFinite(d) && d > 0) setDuration(d);
            setYtReady(true);
            setError(false);
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              p.playVideo();
            }
          },
          onStateChange: (e) => {
            if (cancelled) return;
            const states = window.YT?.PlayerState;
            const d = e.target.getDuration();
            if (Number.isFinite(d) && d > 0) setDuration(d);
            if (states && e.data === states.PLAYING) {
              setPlaying(true);
              setError(false);
            } else if (states && (e.data === states.PAUSED || e.data === states.ENDED)) {
              setPlaying(false);
              if (e.data === states.ENDED) setCurrent(0);
            }
          },
          onError: () => {
            if (cancelled) return;
            setError(true);
            setPlaying(false);
            pendingPlayRef.current = false;
          },
        },
      });
    };

    if (window.YT?.Player) {
      createPlayer();
    } else {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        createPlayer();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        script.onerror = () => {
          if (!cancelled) setError(true);
        };
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      ytPlayerRef.current?.destroy();
      ytPlayerRef.current = null;
      if (ytHostRef.current) ytHostRef.current.innerHTML = "";
      setYtReady(false);
    };
  }, [youtubeId]);

  useEffect(() => {
    if (!youtubeId || !playing) return;
    const id = window.setInterval(() => {
      const p = ytPlayerRef.current;
      if (!p) return;
      const t = p.getCurrentTime();
      const d = p.getDuration();
      if (Number.isFinite(t)) setCurrent(t);
      if (Number.isFinite(d) && d > 0) setDuration(d);
    }, 250);
    return () => window.clearInterval(id);
  }, [youtubeId, playing]);

  const music: MusicValue = {
    hasSong,
    playing,
    loading: Boolean(youtubeId && !ytReady && !error),
    error,
    current,
    duration,
    volume,
    muted,
    youtubeId,
    externalUrl,
    toggle: () => {
      if (youtubeId) {
        const p = ytPlayerRef.current;
        if (!p || !ytReady) {
          pendingPlayRef.current = !pendingPlayRef.current;
          return;
        }
        if (playing) p.pauseVideo();
        else p.playVideo();
        return;
      }
      const audio = audioRef.current;
      if (!audio) return;
      if (audio.paused) void audio.play().catch(() => setPlaying(false));
      else audio.pause();
    },
    seek: (seconds) => {
      if (youtubeId) {
        const p = ytPlayerRef.current;
        if (!p || !ytReady) return;
        p.seekTo(seconds, true);
        setCurrent(seconds);
        return;
      }
      const audio = audioRef.current;
      if (!audio) return;
      audio.currentTime = seconds;
      setCurrent(seconds);
    },
    setVolume: (next) => {
      volumeRef.current = next;
      mutedRef.current = next === 0;
      setVolumeState(next);
      setMuted(next === 0);
      if (youtubeId) {
        const p = ytPlayerRef.current;
        if (!p || !ytReady) return;
        p.setVolume(Math.round(next * 100));
        if (next === 0) p.mute();
        else p.unMute();
        return;
      }
      const audio = audioRef.current;
      if (!audio) return;
      audio.volume = next;
      audio.muted = next === 0;
    },
    toggleMute: () => {
      const nextMuted = !mutedRef.current;
      mutedRef.current = nextMuted;
      setMuted(nextMuted);
      if (youtubeId) {
        const p = ytPlayerRef.current;
        if (!p || !ytReady) return;
        if (nextMuted) p.mute();
        else p.unMute();
        return;
      }
      const audio = audioRef.current;
      if (!audio) return;
      audio.muted = nextMuted;
    },
  };

  const answersValue: AnswersValue = {
    answers,
    choose: (questionId, option) =>
      setAnswers((prev) => {
        const next = { ...prev, [questionId]: option };
        try {
          localStorage.setItem("loveguru-answers", JSON.stringify(next));
        } catch {
          /* storage unavailable */
        }
        return next;
      }),
  };

  return (
    <AnswersContext.Provider value={answersValue}>
      <MusicContext.Provider value={music}>
        {children}
        {youtubeId ? (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed -left-[9999px] top-0 h-[200px] w-[200px] overflow-hidden opacity-0"
          >
            <div ref={ytHostRef} />
          </div>
        ) : hasSong ? (
          <audio
            ref={audioRef}
            src={song.src}
            preload="metadata"
            onLoadedMetadata={readDuration}
            onDurationChange={readDuration}
            onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
          />
        ) : null}
      </MusicContext.Provider>
    </AnswersContext.Provider>
  );
}

export function useAnswers() {
  const value = useContext(AnswersContext);
  if (!value) throw new Error("useAnswers must be used inside SurpriseProvider");
  return value;
}

export function useMusic() {
  const value = useContext(MusicContext);
  if (!value) throw new Error("useMusic must be used inside SurpriseProvider");
  return value;
}
