import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { products, media, releases } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { Reveal, ChapterRule } from "@/components/site/Motion";
import { Sleeve } from "@/components/site/Listen";

export const Route = createFileRoute("/shop/")({
  head: () => ({
    meta: [
      { title: "Sedition Drop — official goods" },
      {
        name: "description",
        content:
          "SEDITION DROP: official apparel, hats, accessories, physical music and tour exclusives from SEDITION MUSIC.",
      },
      { property: "og:title", content: "Sedition Drop — official goods" },
      { property: "og:description", content: "Official SEDITION MUSIC apparel, physical music and tour exclusives." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

/** Editorial category index. Rendered as text, never as pills. */
const CATEGORIES = [
  { id: "all", label: { fr: "Tout", en: "All", es: "Todo" } },
  { id: "tees", label: { fr: "T-shirts", en: "Tees", es: "Camisetas" } },
  { id: "hoodies", label: { fr: "Hoodies", en: "Hoodies", es: "Hoodies" } },
  { id: "hats", label: { fr: "Casquettes", en: "Hats", es: "Gorras" } },
  { id: "music", label: { fr: "Musique", en: "Music", es: "Música" } },
  { id: "accessories", label: { fr: "Accessoires", en: "Accessories", es: "Accesorios" } },
  { id: "tour-exclusives", label: { fr: "Tournée", en: "Tour", es: "Gira" } },
  { id: "limited", label: { fr: "Limitée", en: "Limited", es: "Limitada" } },
] as const;

/** Configurable active collection label — replaced by shop admin later. */
const ACTIVE_COLLECTION = "DROP 001";

function ShopPage() {
  const { tr, lang } = useLang();
  const [cat, setCat] = useState<string>("all");

  const list = products.filter(
    (p) => p.status !== "draft" && (cat === "all" || p.category === cat),
  );

  return (
    <div>
      <header className="relative min-h-[85svh] overflow-hidden border-b border-border">
        <img
          src={media.nightlife}
          alt="Sedition Music campaign photography"
          className="absolute inset-0 size-full scale-105 object-cover opacity-60 animate-drift"
          fetchPriority="high"
        />
        <div className="absolute inset-0 scrim" aria-hidden />
        <div className="relative mx-auto flex min-h-[85svh] max-w-[1600px] flex-col justify-end px-4 pb-12 lg:px-8 lg:pb-16">
          <p className="eyebrow text-amber">{ACTIVE_COLLECTION}</p>
          <h1 className="display mt-3 text-[clamp(3.5rem,17vw,15rem)] leading-[0.78]">
            Sedition
            <span className="block pl-[8vw] text-primary">Drop</span>
          </h1>
          <p className="eyebrow mt-6 text-foreground/70">
            {lang === "fr"
              ? "Articles officiels — musique / vêtements / tournée"
              : lang === "es"
                ? "Artículos oficiales — música / ropa / gira"
                : "Official goods — music / apparel / tour"}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-10 lg:px-8 lg:py-14">
        <nav
          aria-label="Shop categories"
          className="no-scrollbar -mx-4 flex gap-x-8 gap-y-2 overflow-x-auto border-b border-border px-4 pb-4 lg:mx-0 lg:flex-wrap lg:px-0"
        >
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              aria-pressed={cat === c.id}
              className={`eyebrow shrink-0 whitespace-nowrap transition-colors ${
                cat === c.id ? "text-primary underline underline-offset-8" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tr(c.label)}
            </button>
          ))}
        </nav>

        {list.length === 0 ? (
          <section className="py-16 lg:py-28">
            <p className="display text-[clamp(2.75rem,12vw,10rem)] leading-[0.82]">
              Drop
              <span className="block pl-[6vw] text-amber">Incoming.</span>
            </p>
            <p className="mt-8 max-w-xl text-sm text-muted-foreground">
              {lang === "fr"
                ? "Aucun produit, prix ou inventaire n'est inventé. Le catalogue apparaîtra ici dès sa saisie dans l'administration boutique."
                : lang === "es"
                  ? "No se inventa ningún producto, precio ni inventario. El catálogo aparecerá cuando se cargue en el panel."
                  : "No product, price or inventory is invented. The catalogue appears here as soon as it is entered in the shop admin."}
            </p>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              <Link to="/" hash="newsletter" className="eyebrow bg-amber px-7 py-4 text-amber-foreground">
                {lang === "fr" ? "Prévenez-moi" : lang === "es" ? "Avísenme" : "Notify me"}
              </Link>
              <Link to="/music" className="eyebrow self-center text-muted-foreground hover:text-primary">
                {lang === "fr" ? "Écouter le catalogue →" : lang === "es" ? "Escuchar el catálogo →" : "Hear the catalogue →"}
              </Link>
            </div>
          </section>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-6">
            {list.map((p, i) => {
              // Asymmetric editorial rhythm: large / small / small / wide.
              const span =
                i % 5 === 0 ? "lg:col-span-4" : i % 5 === 4 ? "lg:col-span-6" : "lg:col-span-2";
              return (
                <Reveal key={p.id} className={`col-span-2 ${span}`}>
                  <Link to="/shop/$slug" params={{ slug: p.slug }} className="group block">
                    <div className="relative overflow-hidden bg-card">
                      {p.image_url ? (
                        <img
                          src={p.image_url}
                          alt={p.name}
                          loading="lazy"
                          className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex aspect-[4/5] w-full items-end p-6">
                          <span className="display text-4xl text-foreground/25">{p.name}</span>
                        </div>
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
                      {p.status === "sold_out"
                        ? lang === "fr"
                          ? "Épuisé"
                          : lang === "es"
                            ? "Agotado"
                            : "Sold out"
                        : lang === "fr"
                          ? "Disponible"
                          : lang === "es"
                            ? "Disponible"
                            : "In stock"}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        )}

        {/* Physical music cross-link — the catalogue is real, the merch is not yet. */}
        <section className="mt-24">
          <ChapterRule index="02" label={lang === "fr" ? "Musique physique" : lang === "es" ? "Música física" : "Physical music"} />
          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] lg:items-end">
            <Sleeve release={releases[0]!} />
            <div>
              <p className="display text-[clamp(2rem,7vw,5rem)] leading-[0.9]">
                {lang === "fr" ? "CD. Vinyle." : lang === "es" ? "CD. Vinilo." : "CD. Vinyl."}
                <span className="block text-primary">
                  {lang === "fr" ? "Objets réels." : lang === "es" ? "Objetos reales." : "Real objects."}
                </span>
              </p>
              <p className="mt-5 max-w-lg text-sm text-muted-foreground">
                {lang === "fr"
                  ? "Les formats physiques seront listés ici — pressage, éditions signées et coffrets — uniquement lorsqu'ils existent."
                  : lang === "es"
                    ? "Los formatos físicos se listarán aquí — prensado, ediciones firmadas y packs — solo cuando existan."
                    : "Physical formats will be listed here — pressings, signed editions and bundles — only once they exist."}
              </p>
              <Link to="/music" className="eyebrow mt-6 inline-block text-primary underline underline-offset-4">
                {lang === "fr" ? "Le catalogue" : lang === "es" ? "El catálogo" : "The catalogue"} →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
