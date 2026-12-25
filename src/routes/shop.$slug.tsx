import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  SHIPPING_NOTICE_LONG,
  merchCategories,
  merchCollections,
  productBySlug,
  publicProducts,
  variantLabel,
  type MerchProduct,
  type MerchVariant,
  type VariantAxis,
} from "@/lib/merch";
import { productMedia, primaryMedia } from "@/lib/merch-media";
import { useCart } from "@/lib/cart";
import { useLang, type Lang } from "@/lib/i18n";
import { Reveal } from "@/components/site/Motion";

export const Route = createFileRoute("/shop/$slug")({
  loader: ({ params }) => {
    const product = productBySlug(params.slug);
    if (!product || !publicProducts().some((p) => p.id === product.id)) throw notFound();
    return { slug: product.slug };
  },
  head: ({ loaderData }) => {
    const p = loaderData ? productBySlug(loaderData.slug) : undefined;
    if (!p)
      return {
        meta: [{ title: "Unavailable — Sedition Drop" }, { name: "robots", content: "noindex" }],
      };
    const desc = `${p.name} — SEDITION DROP 001, official SEDITION MUSIC goods.`;
    return {
      meta: [
        { title: `${p.name} — Sedition Drop 001` },
        { name: "description", content: desc },
        { property: "og:title", content: `${p.name} — Sedition Drop 001` },
        { property: "og:description", content: desc },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(p.is_demo ? [{ name: "robots", content: "noindex" }] : []),
      ],
    };
  },
  notFoundComponent: ProductNotFound,
  component: ProductPage,
});

const tr = (lang: Lang, fr: string, en: string, es: string) =>
  lang === "fr" ? fr : lang === "es" ? es : en;

/** Which variant field each selector axis reads. Format, dimension and device live in `style`. */
const FIELD: Record<VariantAxis, "size" | "color" | "style"> = {
  size: "size",
  color: "color",
  format: "style",
  dimension: "style",
  device: "style",
};

function axisLabel(axis: VariantAxis, product: MerchProduct, lang: Lang) {
  switch (axis) {
    case "size":
      return tr(lang, "Taille", "Size", "Talla");
    case "color":
      return tr(lang, "Couleur", "Colour", "Color");
    case "dimension":
      return tr(lang, "Dimensions", "Print size", "Medidas");
    case "device":
      return tr(lang, "Modèle d'appareil", "Device model", "Modelo de dispositivo");
    case "format":
      return product.category === "music"
        ? tr(lang, "Édition / format", "Edition / format", "Edición / formato")
        : tr(lang, "Format", "Format", "Formato");
  }
}

function ProductNotFound() {
  return (
    <div className="mx-auto flex min-h-[70svh] max-w-[1600px] flex-col justify-center px-4 py-32 lg:px-8">
      <p className="eyebrow text-amber">Sedition Drop 001</p>
      <p className="display mt-4 text-[clamp(2.5rem,11vw,9rem)] leading-[0.82]">
        Drop<span className="block pl-[6vw] text-primary">Incoming.</span>
      </p>
      <Link
        to="/shop"
        className="eyebrow mt-8 inline-block text-primary underline underline-offset-4"
      >
        ← Back to the drop
      </Link>
    </div>
  );
}

function ProductPage() {
  const { slug } = Route.useLoaderData();
  const product = productBySlug(slug)!;
  const { lang } = useLang();
  const cart = useCart();
  const media = productMedia(product);
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const axes = product.axes.filter(
    (a, i, arr) => arr.findIndex((b) => FIELD[b] === FIELD[a]) === i,
  );
  const options = useMemo(() => {
    const out: Partial<Record<VariantAxis, string[]>> = {};
    for (const a of axes) {
      const seen: string[] = [];
      for (const v of product.variants) {
        const val = v[FIELD[a]];
        if (val && !seen.includes(val)) seen.push(val);
      }
      out[a] = seen;
    }
    return out;
  }, [product, axes]);

  // Auto-select axes that only have a single option (e.g. caps: adjustable).
  const [sel, setSel] = useState<Partial<Record<VariantAxis, string>>>(() => {
    const init: Partial<Record<VariantAxis, string>> = {};
    for (const a of axes) {
      const only = options[a];
      if (only?.length === 1 && only[0]) init[a] = only[0];
    }
    return init;
  });

  const realAxes = axes.filter((a) => (options[a]?.length ?? 0) > 0);
  const complete = realAxes.every((a) => sel[a]);
  const variant: MerchVariant | undefined =
    product.variants.length === 1
      ? product.variants[0]
      : complete
        ? product.variants.find((v) => realAxes.every((a) => v[FIELD[a]] === sel[a]))
        : undefined;
  const available = (a: VariantAxis, val: string) =>
    product.variants.some(
      (v) =>
        v[FIELD[a]] === val && realAxes.every((b) => b === a || !sel[b] || v[FIELD[b]] === sel[b]),
    );

  const category = merchCategories.find((c) => c.id === product.category);
  const cols = merchCollections.filter((c) => product.collections.includes(c.id));
  const soldOut = variant?.status === "sold_out";
  const price = variant?.price ?? product.price;
  const related = publicProducts()
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  const addToBag = () => {
    if (!variant || soldOut) return;
    cart.add(product.id, variant.id, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2400);
  };

  const shown = media[active] ?? media[0];

  return (
    <div className="mx-auto max-w-[1600px] px-4 pt-28 pb-16 lg:px-8 lg:pt-36 lg:pb-24">
      <Link to="/shop" className="eyebrow text-muted-foreground hover:text-primary">
        ← SEDITION DROP 001
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-20">
        <div>
          {shown ? (
            <img
              key={shown.id}
              src={shown.url}
              alt={shown.alt[lang]}
              className="aspect-[4/5] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[4/5] items-end border border-border bg-card p-8">
              <span className="display text-5xl text-foreground/25">{product.name}</span>
            </div>
          )}
          {media.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-6">
              {media.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={m.alt[lang]}
                  aria-pressed={i === active}
                  className={`relative border ${i === active ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"}`}
                >
                  <img
                    src={m.url}
                    alt=""
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                  <span className="eyebrow absolute bottom-1 left-1 text-[9px] text-foreground/80">
                    {m.role}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-muted-foreground">
            {category?.label[lang]}
            {cols.length > 0 && ` · ${cols.map((c) => c.name).join(" · ")}`}
          </p>
          <h1 className="display mt-3 text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.9]">
            {product.name}
          </h1>
          {product.is_demo && (
            <p className="eyebrow mt-4 inline-block border border-amber px-3 py-1 text-amber">
              {tr(
                lang,
                "Aperçu — non disponible à l'achat",
                "Preview — not yet purchasable",
                "Vista previa — aún no disponible",
              )}
            </p>
          )}
          <p className="eyebrow mt-4 text-muted-foreground">
            {price !== null ? `${product.currency} ${price}` : "—"}
          </p>
          <p className="mt-6 max-w-md text-sm text-muted-foreground">{product.description[lang]}</p>
          {product.notice && <p className="eyebrow mt-4 text-amber">{product.notice[lang]}</p>}

          {realAxes.map((a) => (
            <div key={a} className="mt-8 border-t border-border pt-5">
              <p className="eyebrow text-muted-foreground">{axisLabel(a, product, lang)}</p>
              <div
                className="mt-3 flex flex-wrap gap-2"
                role="radiogroup"
                aria-label={axisLabel(a, product, lang)}
              >
                {options[a]!.map((val) => {
                  const on = sel[a] === val;
                  const ok = available(a, val);
                  return (
                    <button
                      key={val}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      disabled={!ok}
                      onClick={() => setSel((s) => ({ ...s, [a]: val }))}
                      className={`eyebrow border px-3 py-2 transition-colors disabled:opacity-30 ${on ? "border-primary text-primary" : "border-border text-foreground/80 hover:border-foreground"}`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="mt-8 flex items-center gap-6 border-t border-border pt-5">
            <p className="eyebrow text-muted-foreground">
              {tr(lang, "Quantité", "Quantity", "Cantidad")}
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-label="Decrease"
                className="display text-2xl"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <span className="display w-6 text-center text-2xl">{qty}</span>
              <button
                type="button"
                aria-label="Increase"
                className="display text-2xl"
                onClick={() => setQty((q) => Math.min(10, q + 1))}
              >
                +
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={addToBag}
            disabled={!variant || soldOut}
            className="eyebrow mt-8 w-full bg-primary px-8 py-5 text-primary-foreground transition-colors hover:bg-amber disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
          >
            {soldOut
              ? tr(lang, "Épuisé", "Sold out", "Agotado")
              : !variant
                ? tr(lang, "Choisir une option", "Select an option", "Elige una opción")
                : added
                  ? tr(lang, "Ajouté au sac ✓", "Added to bag ✓", "Añadido ✓")
                  : tr(lang, "Ajouter au sac", "Add to bag", "Añadir a la bolsa")}
          </button>
          {variant && <p className="eyebrow mt-3 text-muted-foreground">{variantLabel(variant)}</p>}
          {added && (
            <Link
              to="/cart"
              className="eyebrow mt-3 block text-primary underline underline-offset-4"
            >
              {tr(lang, "Voir le sac →", "View bag →", "Ver bolsa →")}
            </Link>
          )}

          <p className="mt-8 border-t border-border pt-5 text-sm text-muted-foreground">
            {SHIPPING_NOTICE_LONG[lang]}
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <Reveal className="mt-24 border-t border-border pt-8">
          <p className="eyebrow text-muted-foreground">
            {tr(lang, "À voir aussi", "You may also like", "También")}
          </p>
          <div className="mt-6 grid gap-8 sm:grid-cols-3">
            {related.map((p) => {
              const m = primaryMedia(p);
              return (
                <Link key={p.id} to="/shop/$slug" params={{ slug: p.slug }} className="group">
                  {m && (
                    <img
                      src={m.url}
                      alt={m.alt[lang]}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover"
                    />
                  )}
                  <p className="display mt-3 text-xl group-hover:text-primary">{p.name}</p>
                </Link>
              );
            })}
          </div>
        </Reveal>
      )}
    </div>
  );
}
