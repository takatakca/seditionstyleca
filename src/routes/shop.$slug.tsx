import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { products, releases } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/site/Motion";

export const Route = createFileRoute("/shop/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug && p.status !== "draft");
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Unavailable — Sedition Drop" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const p = loaderData.product;
    return {
      meta: [
        { title: `${p.name} — Sedition Drop` },
        { name: "description", content: `${p.name} — official SEDITION MUSIC merchandise.` },
        { property: "og:title", content: `${p.name} — Sedition Drop` },
        { property: "og:description", content: `${p.name} — official SEDITION MUSIC merchandise.` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: ProductNotFound,
  component: ProductPage,
});

function ProductNotFound() {
  return (
    <div className="mx-auto flex min-h-[70svh] max-w-[1600px] flex-col justify-center px-4 py-32 lg:px-8">
      <p className="eyebrow text-amber">Sedition Drop</p>
      <p className="display mt-4 text-[clamp(2.5rem,11vw,9rem)] leading-[0.82]">
        Drop
        <span className="block pl-[6vw] text-primary">Incoming.</span>
      </p>
      <p className="mt-6 max-w-lg text-sm text-muted-foreground">
        This item is not in the catalogue. Products appear here once they are entered in the shop admin — nothing is
        invented.
      </p>
      <Link to="/shop" className="eyebrow mt-8 inline-block text-primary underline underline-offset-4">
        ← Back to the drop
      </Link>
    </div>
  );
}

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { lang } = useLang();
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState<string | null>(null);

  const related = products.filter((p) => p.id !== product.id && p.status !== "draft").slice(0, 3);
  const relatedRelease = releases.find((r) => product.name.toLowerCase().includes(r.title.toLowerCase()));

  return (
    <div className="mx-auto max-w-[1600px] px-4 pt-28 pb-16 lg:px-8 lg:pt-36 lg:pb-24">
      <Link to="/shop" className="eyebrow text-muted-foreground hover:text-primary">
        ← {lang === "fr" ? "Boutique" : lang === "es" ? "Tienda" : "Shop"}
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-20">
        <div className="space-y-4">
          {product.image_url ? (
            <img src={product.image_url} alt={product.name} className="w-full object-cover" />
          ) : (
            <div className="flex aspect-[4/5] w-full items-end border border-border bg-card p-8">
              <span className="display text-5xl text-foreground/25">{product.name}</span>
            </div>
          )}
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <h1 className="display text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.9]">{product.name}</h1>
          <p className="eyebrow mt-4 text-muted-foreground">
            {product.price !== null ? `${product.currency} ${product.price}` : "—"}
          </p>

          <div className="mt-10 border-t border-border pt-6">
            <p className="eyebrow text-muted-foreground">
              {lang === "fr" ? "Taille" : lang === "es" ? "Talla" : "Size"}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {["S", "M", "L", "XL", "2XL"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  aria-pressed={size === s}
                  className={`eyebrow ${size === s ? "text-primary underline underline-offset-8" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-6 border-t border-border pt-6">
            <p className="eyebrow text-muted-foreground">
              {lang === "fr" ? "Quantité" : lang === "es" ? "Cantidad" : "Quantity"}
            </p>
            <div className="flex items-center gap-4">
              <button type="button" aria-label="Decrease" className="display text-2xl" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                −
              </button>
              <span className="display text-2xl">{qty}</span>
              <button type="button" aria-label="Increase" className="display text-2xl" onClick={() => setQty((q) => q + 1)}>
                +
              </button>
            </div>
          </div>

          <button
            type="button"
            disabled={!size || product.status === "sold_out"}
            className="eyebrow mt-8 w-full bg-primary px-8 py-5 text-primary-foreground disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
          >
            {product.status === "sold_out"
              ? lang === "fr"
                ? "Épuisé"
                : lang === "es"
                  ? "Agotado"
                  : "Sold out"
              : size
                ? lang === "fr"
                  ? "Ajouter au sac"
                  : lang === "es"
                    ? "Añadir a la bolsa"
                    : "Add to bag"
                : lang === "fr"
                  ? "Choisir une taille"
                  : lang === "es"
                    ? "Elige una talla"
                    : "Select a size"}
          </button>

          <dl className="mt-12 space-y-6 border-t border-border pt-8 text-sm">
            {[
              { k: { fr: "Matières", en: "Materials", es: "Materiales" } },
              { k: { fr: "Livraison", en: "Shipping", es: "Envíos" } },
              { k: { fr: "Retours", en: "Returns", es: "Devoluciones" } },
              { k: { fr: "Tailles", en: "Size information", es: "Tallas" } },
            ].map((row) => (
              <div key={row.k.en}>
                <dt className="eyebrow text-muted-foreground">{row.k[lang]}</dt>
                <dd className="mt-1 text-muted-foreground/70">
                  {lang === "fr"
                    ? "À saisir dans l'administration boutique."
                    : lang === "es"
                      ? "Por cargar en el panel de la tienda."
                      : "To be entered in the shop admin."}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {relatedRelease && (
        <Reveal className="mt-24 border-t border-border pt-8">
          <p className="eyebrow text-muted-foreground">
            {lang === "fr" ? "Sortie liée" : lang === "es" ? "Lanzamiento relacionado" : "Related release"}
          </p>
          <Link
            to="/music/$slug"
            params={{ slug: relatedRelease.slug }}
            className="display mt-3 block text-[clamp(2rem,7vw,5rem)] leading-[0.9] hover:text-primary"
          >
            {relatedRelease.title} →
          </Link>
        </Reveal>
      )}

      {related.length > 0 && (
        <Reveal className="mt-20 border-t border-border pt-8">
          <p className="eyebrow text-muted-foreground">
            {lang === "fr" ? "À voir aussi" : lang === "es" ? "También" : "You may also like"}
          </p>
          <div className="mt-6 grid gap-8 sm:grid-cols-3">
            {related.map((p) => (
              <Link key={p.id} to="/shop/$slug" params={{ slug: p.slug }} className="group">
                {p.image_url && (
                  <img src={p.image_url} alt={p.name} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                )}
                <p className="display mt-3 text-xl group-hover:text-primary">{p.name}</p>
              </Link>
            ))}
          </div>
        </Reveal>
      )}
    </div>
  );
}
