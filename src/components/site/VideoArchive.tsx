import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { releaseBySlug, youtubeThumb, youtubeWatch, type Video } from "@/lib/content";
import { ListenButton } from "@/components/site/Listen";
import { YouTubeStage } from "@/components/site/YouTubeStage";
import { useLang, type Localized } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const copy = {
  watchYt: { fr: "Voir sur YouTube", en: "Watch on YouTube", es: "Ver en YouTube" },
  listenTo: { fr: "Écouter", en: "Listen to", es: "Escuchar" },
  play: { fr: "Lecture", en: "Play", es: "Reproducir" },
  close: { fr: "Fermer", en: "Close", es: "Cerrar" },
  prev: { fr: "Précédent", en: "Previous", es: "Anterior" },
  next: { fr: "Suivant", en: "Next", es: "Siguiente" },
} satisfies Record<string, Localized>;

/** YouTube-hosted thumbnail with a graceful fallback — never a broken frame. */
export function VideoThumb({
  videoId,
  alt,
  className,
}: {
  videoId: string;
  alt: string;
  className?: string;
}) {
  const [src, setSrc] = useState(youtubeThumb(videoId, "max"));
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      width={1280}
      height={720}
      onError={() => setSrc(youtubeThumb(videoId, "hq"))}
      className={cn("size-full object-cover", className)}
    />
  );
}

/** Poster tile — no iframe until the viewer explicitly opens the video. */
export function VideoTile({
  video,
  onOpen,
  className,
  ratio = "aspect-video",
}: {
  video: Video;
  onOpen: () => void;
  className?: string;
  ratio?: string;
}) {
  const { tr } = useLang();
  if (!video.youtube_id) return null;
  const release = video.release_slug ? releaseBySlug(video.release_slug) : undefined;

  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        "group relative block w-full overflow-hidden bg-surface text-left",
        ratio,
        className,
      )}
      aria-label={`${tr(copy.play)} — ${video.title}`}
    >
      <VideoThumb
        videoId={video.youtube_id}
        alt={video.title}
        className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
      />
      <span
        aria-hidden
        className="absolute inset-0 scrim opacity-80 transition-opacity group-hover:opacity-100"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex size-14 items-center justify-center bg-primary text-primary-foreground opacity-0 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100">
          <Play className="size-5" />
        </span>
      </span>
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4">
        <span className="min-w-0">
          <span className="display block truncate text-[clamp(1rem,2.4vw,1.75rem)] leading-tight">
            {video.title}
          </span>
          {release && <span className="eyebrow mt-1 block text-primary">{release.title}</span>}
        </span>
        <span className="eyebrow hidden shrink-0 text-foreground/70 transition-colors group-hover:text-primary sm:block">
          Watch
        </span>
      </span>
    </button>
  );
}

/** Near-fullscreen cinematic viewer. Only one player exists while it is open. */
export function VideoLightbox({
  videos,
  index,
  onClose,
  onIndex,
}: {
  videos: Video[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const { tr } = useLang();
  const video = videos[index];

  const step = useCallback(
    (d: number) => onIndex((index + d + videos.length) % videos.length),
    [index, onIndex, videos.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, step]);

  if (!video?.youtube_id) return null;
  const release = video.release_slug ? releaseBySlug(video.release_slug) : undefined;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      className="fixed inset-0 z-[80] flex flex-col bg-background/98"
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-3 lg:px-8">
        <p className="eyebrow text-primary">Sedition — Video</p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label={tr(copy.prev)}
            className="flex size-11 items-center justify-center hover:text-primary"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label={tr(copy.next)}
            className="flex size-11 items-center justify-center hover:text-primary"
          >
            <ChevronRight className="size-5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={tr(copy.close)}
            autoFocus
            className="flex size-11 items-center justify-center hover:text-primary"
          >
            <X className="size-5" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center overflow-y-auto px-4 py-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1400px]">
          {/* key forces a fresh player per video — the previous one is destroyed */}
          <YouTubeStage key={video.id} videoId={video.youtube_id} title={video.title} autoplay />
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <div className="min-w-0">
              <h2 className="display text-[clamp(1.75rem,6vw,4rem)] leading-[0.9]">
                {video.title}
              </h2>
              {release && <p className="eyebrow mt-2 text-muted-foreground">{release.title}</p>}
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              {release && (
                <ListenButton
                  release={release}
                  label={`${tr(copy.listenTo)} ${release.title} →`}
                  className="eyebrow bg-primary px-6 py-3 text-primary-foreground hover:bg-amber hover:text-amber-foreground"
                />
              )}
              <a
                href={youtubeWatch(video.youtube_id)}
                target="_blank"
                rel="noreferrer"
                className="eyebrow border-b border-foreground/30 pb-1 hover:border-primary hover:text-primary"
              >
                {tr(copy.watchYt)} ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Tiny controller so pages can render tiles anywhere and share one viewer. */
export function useVideoViewer(list: Video[]) {
  const [index, setIndex] = useState<number | null>(null);
  const open = (v: Video) => setIndex(list.findIndex((x) => x.id === v.id));
  const viewer =
    index !== null && index >= 0 ? (
      <VideoLightbox
        videos={list}
        index={index}
        onClose={() => setIndex(null)}
        onIndex={setIndex}
      />
    ) : null;
  return { open, viewer };
}
