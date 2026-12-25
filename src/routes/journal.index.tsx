import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { journalPosts, media } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/site/Motion";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: [
      { title: "From the road — SEDITION Journal" },
      {
        name: "description",
        content:
          "The SEDITION MUSIC journal: dispatches from the road, Cuba, the studio and the stage.",
      },
      { property: "og:title", content: "From the road — SEDITION Journal" },
      {
        property: "og:description",
        content: "Dispatches from the road, Cuba, the studio and the stage.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JournalPage,
});

const CATEGORIES = ["from the road", "cuba", "studio", "live", "behind the scenes"];

function JournalPage() {
  const { tr, lang } = useLang();
  const [cat, setCat] = useState("all");

  const posts = journalPosts.filter((p) => p.published_at !== null);
  // Only categories that actually contain published articles are offered.
  const available = CATEGORIES.filter((c) =>
    posts.some((p) => p.slug.includes(c.replace(/\s/g, "-"))),
  );
  const list =
    cat === "all" ? posts : posts.filter((p) => p.slug.includes(cat.replace(/\s/g, "-")));
  const [featured, ...archive] = list;

  return (
    <div>
      <header className="relative min-h-[80svh] overflow-hidden border-b border-border">
        <img
          src={media.heroCar}
          alt="On the road with Sedition Music"
          className="absolute inset-0 size-full scale-105 object-cover opacity-60 animate-drift"
          fetchPriority="high"
        />
        <div className="absolute inset-0 scrim" aria-hidden />
        <div className="relative mx-auto flex min-h-[80svh] max-w-[1600px] flex-col justify-end px-4 pb-12 lg:px-8 lg:pb-16">
          <p className="eyebrow text-amber">Sedition Journal</p>
          <h1 className="display mt-3 text-[clamp(3.5rem,17vw,15rem)] leading-[0.78]">
            From
            <span className="block pl-[10vw]">the</span>
            <span className="block pl-[18vw] text-primary">Road</span>
          </h1>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-12 lg:px-8 lg:py-16">
        {available.length > 0 && (
          <nav
            aria-label="Journal categories"
            className="no-scrollbar flex gap-x-8 overflow-x-auto border-b border-border pb-4"
          >
            {["all", ...available].map((c) => (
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
        )}

        {list.length === 0 ? (
          <section className="py-16 lg:py-28">
            <p className="display text-[clamp(2.25rem,10vw,8rem)] leading-[0.85]">
              From the road
              <span className="block text-amber">— coming soon.</span>
            </p>
            <p className="mt-8 max-w-xl text-sm text-muted-foreground">
              {lang === "fr"
                ? "Les récits, photos et notes de tournée seront publiés ici. Rien n'est écrit à la place de l'artiste."
                : lang === "es"
                  ? "Los relatos, fotos y notas de gira se publicarán aquí. Nada se escribe en lugar del artista."
                  : "Stories, photographs and road notes are published here. Nothing is written on the artist's behalf."}
            </p>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              <Link
                to="/"
                hash="newsletter"
                className="eyebrow bg-amber px-7 py-4 text-amber-foreground"
              >
                {lang === "fr" ? "Prévenez-moi" : lang === "es" ? "Avísenme" : "Notify me"}
              </Link>
              <Link
                to="/gallery"
                className="eyebrow self-center text-muted-foreground hover:text-primary"
              >
                {lang === "fr"
                  ? "Voir l'archive photo"
                  : lang === "es"
                    ? "Ver el archivo"
                    : "See the photo archive"}{" "}
                →
              </Link>
            </div>
          </section>
        ) : (
          <>
            {featured && (
              <Reveal className="mt-12">
                <Link to="/journal/$slug" params={{ slug: featured.slug }} className="group block">
                  {featured.image_url && (
                    <img
                      src={featured.image_url}
                      alt={tr(featured.title)}
                      className="h-[70svh] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.02]"
                    />
                  )}
                  <p className="eyebrow mt-5 text-amber">{featured.published_at}</p>
                  <p className="display mt-2 max-w-5xl text-[clamp(2rem,8vw,6.5rem)] leading-[0.88] group-hover:text-primary">
                    {tr(featured.title)}
                  </p>
                  <span className="eyebrow mt-4 inline-block text-primary">Read →</span>
                </Link>
              </Reveal>
            )}

            <div className="mt-24 space-y-20">
              {archive.map((p, i) => {
                const mode = i % 4;
                return (
                  <Reveal key={p.id}>
                    <Link
                      to="/journal/$slug"
                      params={{ slug: p.slug }}
                      className={
                        mode === 0
                          ? "group grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:items-end"
                          : mode === 1
                            ? "group grid gap-8 lg:grid-cols-[minmax(0,0.5fr)_minmax(0,1fr)] lg:items-center"
                            : mode === 2
                              ? "group block max-w-4xl"
                              : "group block"
                      }
                    >
                      {mode !== 2 && p.image_url && (
                        <img
                          src={p.image_url}
                          alt={tr(p.title)}
                          loading="lazy"
                          className={
                            mode === 3
                              ? "h-[60svh] w-full object-cover"
                              : mode === 1
                                ? "aspect-[3/4] w-full object-cover"
                                : "aspect-[16/9] w-full object-cover"
                          }
                        />
                      )}
                      <div>
                        <p className="eyebrow text-muted-foreground">{p.published_at}</p>
                        <p className="display mt-2 text-[clamp(1.75rem,5vw,4rem)] leading-[0.94] group-hover:text-primary">
                          {tr(p.title)}
                        </p>
                        <p className="mt-3 max-w-xl text-sm text-muted-foreground">
                          {tr(p.excerpt)}
                        </p>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
