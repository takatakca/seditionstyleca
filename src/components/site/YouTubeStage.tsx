import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { youtubeThumb, youtubeWatch } from "@/lib/content";
import { useLang, type Localized } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ *
 * Single-instance YouTube IFrame API loader.
 * Only one player on the page is ever allowed to autoplay.
 * ------------------------------------------------------------------ */

type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  getPlayerState: () => number;
  destroy: () => void;
};

declare global {
  interface Window {
    YT?: {
      Player: new (el: HTMLElement | string, opts: Record<string, unknown>) => YTPlayer;
      PlayerState: { PLAYING: number; PAUSED: number; ENDED: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<void> | null = null;

function loadYouTubeApi(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.YT?.Player) return Promise.resolve();
  if (apiPromise) return apiPromise;
  apiPromise = new Promise<void>((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    document.head.appendChild(s);
  });
  return apiPromise;
}

/** Global claim so two stages never autoplay at once. */
let autoplayOwner: symbol | null = null;

const copy = {
  soundOff: {
    fr: "Son coupé — touchez pour écouter",
    en: "Sound off — tap to hear",
    es: "Sin sonido — toca para oír",
  },
  soundOn: { fr: "Couper le son", en: "Mute", es: "Silenciar" },
  play: { fr: "Lecture", en: "Play", es: "Reproducir" },
  pause: { fr: "Pause", en: "Pause", es: "Pausa" },
  watch: { fr: "Voir sur YouTube", en: "Watch on YouTube", es: "Ver en YouTube" },
  blocked: {
    fr: "Le navigateur a bloqué la lecture automatique.",
    en: "Your browser blocked autoplay.",
    es: "El navegador bloqueó la reproducción automática.",
  },
} satisfies Record<string, Localized>;

export function YouTubeStage({
  videoId,
  title,
  autoplay = false,
  className,
}: {
  videoId: string;
  title: string;
  autoplay?: boolean;
  className?: string;
}) {
  const { tr } = useLang();
  const hostRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const claim = useRef<symbol>(Symbol("yt-stage"));

  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(false); // player mounted at all
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [blocked, setBlocked] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  /* Mount the real player only when it is actually needed. */
  const mount = useCallback(
    async (shouldAutoplay: boolean) => {
      if (playerRef.current || !mountRef.current) return;
      await loadYouTubeApi();
      if (!window.YT?.Player || !mountRef.current) return;
      setActive(true);
      playerRef.current = new window.YT.Player(mountRef.current, {
        videoId,
        host: "https://www.youtube-nocookie.com",
        playerVars: {
          autoplay: shouldAutoplay ? 1 : 0,
          mute: 1,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (e: { target: YTPlayer }) => {
            setReady(true);
            e.target.mute();
            if (shouldAutoplay) e.target.playVideo();
          },
          onStateChange: (e: { data: number }) => {
            setPlaying(e.data === window.YT?.PlayerState.PLAYING);
            if (e.data === window.YT?.PlayerState.PLAYING) setBlocked(false);
          },
          onAutoplayBlocked: () => setBlocked(true),
        },
      });
    },
    [videoId],
  );

  /* Autoplay only when >50% of the player is on screen. */
  useEffect(() => {
    const el = hostRef.current;
    if (!el || !autoplay || reduced) return;
    if (typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            if (autoplayOwner && autoplayOwner !== claim.current) return;
            autoplayOwner = claim.current;
            if (playerRef.current) playerRef.current.playVideo();
            else void mount(true);
          } else if (!entry.isIntersecting) {
            if (autoplayOwner === claim.current) autoplayOwner = null;
            playerRef.current?.pauseVideo();
          }
        }
      },
      { threshold: [0, 0.5, 0.75] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (autoplayOwner === claim.current) autoplayOwner = null;
    };
  }, [autoplay, mount, reduced]);

  useEffect(() => {
    return () => {
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, []);

  const toggleSound = () => {
    if (!playerRef.current) {
      void mount(true);
      return;
    }
    if (muted) {
      playerRef.current.unMute();
      playerRef.current.playVideo();
      setMuted(false);
    } else {
      playerRef.current.mute();
      setMuted(true);
    }
  };

  const togglePlay = () => {
    if (!playerRef.current) {
      void mount(true);
      return;
    }
    if (playing) playerRef.current.pauseVideo();
    else playerRef.current.playVideo();
  };

  const showPoster = !active || !ready || blocked;

  return (
    <div
      ref={hostRef}
      className={cn("relative aspect-video w-full overflow-hidden bg-surface", className)}
    >
      <div
        ref={mountRef}
        className={cn("size-full", showPoster && "pointer-events-none opacity-0")}
      />

      {/* Poster frame: instant, no spinner, no broken player. */}
      {showPoster && (
        <button
          type="button"
          onClick={() => (playerRef.current ? togglePlay() : void mount(true))}
          className="group absolute inset-0 size-full"
          aria-label={`${tr(copy.play)} — ${title}`}
        >
          <img
            src={youtubeThumb(videoId)}
            alt={title}
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]"
          />
          <span aria-hidden className="absolute inset-0 scrim" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex size-20 items-center justify-center bg-primary text-primary-foreground transition-transform duration-300 group-hover:scale-110">
              <Play className="size-7" />
            </span>
          </span>
          {blocked && (
            <span className="eyebrow absolute bottom-4 left-4 text-foreground/70">
              {tr(copy.blocked)}
            </span>
          )}
        </button>
      )}

      {/* Controls — never overlay the YouTube logo area (bottom-right). */}
      {!showPoster && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-3 sm:p-5">
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? tr(copy.pause) : tr(copy.play)}
              className="flex size-11 items-center justify-center bg-background/70 backdrop-blur hover:bg-primary hover:text-primary-foreground"
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
            <button
              type="button"
              onClick={toggleSound}
              className={cn(
                "eyebrow flex items-center gap-2 px-4 py-3 backdrop-blur",
                muted
                  ? "bg-primary text-primary-foreground animate-pulse-soft"
                  : "bg-background/70 hover:bg-background",
              )}
            >
              {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              <span className="hidden sm:inline">
                {muted ? tr(copy.soundOff) : tr(copy.soundOn)}
              </span>
              <span className="sm:hidden">{muted ? "Sound on" : "Mute"}</span>
            </button>
          </div>
          <a
            href={youtubeWatch(videoId)}
            target="_blank"
            rel="noreferrer"
            className="eyebrow pointer-events-auto mr-16 hidden border-b border-foreground/40 pb-1 text-foreground/80 hover:border-primary hover:text-primary md:inline-block"
          >
            {tr(copy.watch)} ↗
          </a>
        </div>
      )}
    </div>
  );
}
