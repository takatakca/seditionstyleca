import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { media } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/site/Motion";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Archive — SEDITION in frame" },
      {
        name: "description",
        content: "The SEDITION MUSIC photographic archive: live, Cuba, the road and the studio.",
      },
      { property: "og:title", content: "Archive — SEDITION in frame" },
      { property: "og:description", content: "The SEDITION MUSIC photographic archive." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

type Frame = {
  id: string;
  src: string;
  alt: string;
  category: "live" | "cuba" | "road" | "studio" | "backstage";
  location: string | null;
  credit: string | null;
};

/** Only real, artist-supplied photography. No invented metadata. */
const frames: Frame[] = [
  {
    id: "f1",
    src: media.heroCar,
    alt: "Sedition with a classic car in Cuba",
    category: "cuba",
    location: "Cuba",
    credit: null,
  },
  {
    id: "f2",
    src: media.nightlife,
    alt: "Night out in Matanzas, Cuba",
    category: "road",
    location: "Matanzas, Cuba",
    credit: null,
  },
  {
    id: "f3",
    src: media.posterFiesta,
    alt: "Fiesta Pa' Mi Gente concert poster",
    category: "live",
    location: "Matanzas, Cuba",
    credit: null,
  },
];

const CATS = ["all", "live", "cuba", "road", "studio", "backstage"] as const;

function GalleryPage() {
  const { lang } = useLang();
  const [cat, setCat] = useState<(typeof CATS)[number]>("all");
  const [open, setOpen] = useState<number | null>(null);

  const available = CATS.filter((c) => c === "all" || frames.some((f) => f.category === c));
  const list = cat === "all" ? frames : frames.filter((f) => f.category === cat);

  const move = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + list.length) % list.length)),
    [list.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, move]);

  const current = open === null ? null : list[open];

  return (
    <div>
      <header className="border-b border-border px-4 pt-32 pb-10 lg:px-8 lg:pt-44 lg:pb-14">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow text-amber">Sedition in frame</p>
          <h1 className="display mt-3 text-[clamp(3.5rem,18vw,16rem)] leading-[0.78]">Archive</h1>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-10 lg:px-8 lg:py-14">
        <nav
          aria-label="Gallery categories"
          className="no-scrollbar flex gap-x-8 overflow-x-auto border-b border-border pb-4"
        >
          {available.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`eyebrow shrink-0 whitespace-nowrap ${cat === c ? "text-primary underline underline-offset-8" : "text-muted-foreground hover:text-foreground"}`}
            >
              {c}
            </button>
          ))}
        </nav>

        {list.length === 0 ? (
          <p className="py-20 text-sm text-muted-foreground">
            {lang === "fr"
              ? "Archive à venir."
              : lang === "es"
                ? "Archivo próximamente."
                : "Archive coming soon."}
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-6">
            {list.map((f, i) => {
              const span = i % 3 === 0 ? "lg:col-span-4" : "lg:col-span-2";
              const ratio =
                i % 3 === 1 ? "aspect-[3/4]" : i % 3 === 2 ? "aspect-square" : "aspect-[16/10]";
              return (
                <Reveal key={f.id} className={`col-span-2 ${span}`}>
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    className="group relative block w-full overflow-hidden text-left"
                    aria-label={`Open ${f.alt}`}
                  >
                    <img
                      src={f.src}
                      alt={f.alt}
                      loading="lazy"
                      className={`${ratio} w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]`}
                    />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-background/70 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="eyebrow text-foreground">{f.location ?? f.category}</span>
                      {f.credit && (
                        <span className="eyebrow text-muted-foreground">{f.credit}</span>
                      )}
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-50 flex flex-col bg-background/97 p-4 lg:p-8"
          onClick={() => setOpen(null)}
        >
          <div className="flex items-center justify-between">
            <p className="eyebrow text-muted-foreground">
              {String((open ?? 0) + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="eyebrow text-foreground hover:text-primary"
            >
              {lang === "fr" ? "Fermer" : lang === "es" ? "Cerrar" : "Close"} ✕
            </button>
          </div>
          <img
            src={current.src}
            alt={current.alt}
            className="mx-auto my-6 max-h-[75svh] w-auto max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <div
            className="flex items-end justify-between gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="eyebrow text-foreground">{current.alt}</p>
              <p className="eyebrow mt-1 text-muted-foreground">
                {[current.location, current.credit].filter(Boolean).join(" — ")}
              </p>
            </div>
            <div className="flex gap-6">
              <button
                type="button"
                onClick={() => move(-1)}
                className="eyebrow hover:text-primary"
                aria-label="Previous image"
              >
                ← {lang === "fr" ? "Préc." : "Prev"}
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                className="eyebrow hover:text-primary"
                aria-label="Next image"
              >
                {lang === "fr" ? "Suiv." : "Next"} →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
