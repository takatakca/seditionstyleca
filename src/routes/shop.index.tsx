import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { media } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/site/Motion";
import { Kinetic } from "@/components/site/Kinetic";
import {
  ACTIVE_COLLECTION,
  ACTIVE_COLLECTION_TAGLINE,
  SHIPPING_NOTICE,
  merchCategories,
  merchCollections,
  publicProducts,
} from "@/lib/merch";
import { primaryMedia } from "@/lib/merch-media";

export const Route = createFileRoute("/shop/")({
  head: () => ({
    meta: [
      { title: "SEDITION DROP 001 — official goods" },
      {
        name: "description",
        content:
          "SEDITION DROP 001, Québec × Cuba: official apparel, headwear, physical music, posters, accessories and tour pieces from SEDITION MUSIC.",
      },
      { property: "og:title", content: "SEDITION DROP 001 — official goods" },
      {
        property: "og:description",
        content: "Québec × Cuba. Official SEDITION MUSIC apparel, physical music and tour pieces.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const { tr, lang } = useLang();
  const [cat, setCat] = useState<string>("all");
  const [collection, setCollection] = useState<string>("all");

  const all = useMemo(() => publicProducts(), []);
  const list = all.filter(
    (p) =>
      (cat === "all" || p.category === cat) &&
      (collection === "all" || p.collections.includes(collection as never)),
  );

  return (
    <div>
      <header className="relative min-h-[88svh] overflow-hidden border-b border-border">
        <img
          src={media.nightlife}
          alt="SEDITION MUSIC campaign photography, Québec and Cuba"
          className="absolute inset-0 size-full scale-105 object-cover opacity-60 animate-drift"
          fetchPriority="high"
        />
        <div className="absolute inset-0 scrim" aria-hidden />
        <div className="relative mx-auto flex min-h-[88svh] max-w-[1600px] flex-col justify-end px-4 pb-12 lg:px-8 lg:pb-16">
          <p className="eyebrow text-amber">{ACTIVE_COLLECTION_TAGLINE}</p>
          <Kinetic
            as="h1"
            text={["SEDITION", "DROP 001"]}
            className="display mt-3 text-[clamp(3rem,15vw,13rem)] leading-[0.78]"
            lineClassName="[&:nth-child(2)]:pl-[8vw] [&:nth-child(2)]:text-primary"
          />
          <p className="eyebrow mt-6 text-foreground/70">
            {lang === "fr"
              ? "Articles officiels — musique / vêtements / tournée"
              : lang === "es"
                ? "Artículos oficiales — música / ropa / gira"
                : "Official goods — music / apparel / tour"}
          </p>
          <p className="eyebrow mt-2 text-muted-foreground">{tr(SHIPPING_NOTICE)}</p>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-10 lg:px-8 lg:py-14">
        <nav
          aria-label="Shop categories"
          className="no-scrollbar -mx-4 flex gap-x-8 gap-y-2 overflow-x-auto border-b border-border px-4 pb-4 lg:mx-0 lg:flex-wrap lg:px-0"
        >
          {[{ id: "all", label: { fr: "Tout", en: "All", es: "Todo" } }, ...merchCategories].map(
            (c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                aria-pressed={cat === c.id}
                className={`eyebrow shrink-0 whitespace-nowrap transition-colors ${
                  cat === c.id
                    ? "text-primary underline underline-offset-8"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tr(c.label)}
              </button>
            ),
          )}
        </nav>

        <nav
          aria-label="Collections"
          className="no-scrollbar -mx-4 mt-4 flex gap-x-6 overflow-x-auto px-4 lg:mx-0 lg:flex-wrap lg:px-0"
        >
          {[
            { id: "all", name: lang === "fr" ? "TOUTES" : lang === "es" ? "TODAS" : "ALL" },
            ...merchCollections,
          ].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCollection(c.id)}
              aria-pressed={collection === c.id}
              className={`eyebrow shrink-0 whitespace-nowrap text-[0.68rem] transition-colors ${
                collection === c.id
                  ? "text-amber"
                  : "text-muted-foreground/60 hover:text-foreground"
              }`}
            >
              {c.name}
            </button>
          ))}
        </nav>

        <p className="eyebrow mt-6 text-muted-foreground">
          {list.length} {lang === "fr" ? "pièces" : lang === "es" ? "piezas" : "pieces"} —{" "}
          {ACTIVE_COLLECTION}
        </p>

        {list.length === 0 ? (
          <section className="py-16 lg:py-28">
            <p className="display text-[clamp(2.75rem,12vw,10rem)] leading-[0.82]">
              Drop
              <span className="block pl-[6vw] text-amber">Incoming.</span>
            </p>
            <p className="mt-8 max-w-xl text-sm text-muted-foreground">
              {lang === "fr"
                ? "Aucune pièce dans cette sélection pour l'instant."
                : lang === "es"
                  ? "No hay piezas en esta selección por ahora."
                  : "No pieces in this selection right now."}
            </p>
          </section>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-6">
            {list.map((p, i) => {
              const span =
                i % 5 === 0 ? "lg:col-span-4" : i % 5 === 4 ? "lg:col-span-6" : "lg:col-span-2";
              const shot = primaryMedia(p);
              return (
                <Reveal key={p.id} className={`col-span-2 ${span}`}>
                  <Link to="/shop/$slug" params={{ slug: p.slug }} className="group block">
                    <div className="relative overflow-hidden bg-card">
                      {shot ? (
                        <img
                          src={shot.url}
                          alt={tr(shot.alt)}
                          loading="lazy"
                          className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex aspect-[4/5] w-full items-end p-6">
                          <span className="display text-4xl text-foreground/25">{p.name}</span>
                        </div>
                      )}
                      {p.is_demo && (
                        <span className="eyebrow absolute left-4 top-4 bg-background/80 px-2 py-1 text-[0.6rem] text-amber">
                          {lang === "fr" ? "Aperçu" : lang === "es" ? "Vista previa" : "Preview"}
                        </span>
                      )}
                      <span className="eyebrow pointer-events-none absolute bottom-4 left-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        {lang === "fr" ? "Voir" : lang === "es" ? "Ver" : "View"} →
                      </span>
                    </div>
                    <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-border pt-3">
                      <span className="display text-2xl group-hover:text-primary">{p.name}</span>
                      <span className="eyebrow text-muted-foreground">
                        {p.price !== null ? `${p.currency} ${p.price}` : "—"}
                      </span>
                    </div>
                    <p className="eyebrow mt-1 text-muted-foreground">
                      {tr(merchCategories.find((c) => c.id === p.category)?.label)}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        )}

        <p className="mt-20 border-t border-border pt-6 text-sm text-muted-foreground">
          {tr(SHIPPING_NOTICE)}
        </p>
      </div>
    </div>
  );
}
