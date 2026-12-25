import { createFileRoute, Link } from "@tanstack/react-router";
import { useLang, type Lang } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { SHIPPING_NOTICE, SHIPPING_NOTICE_LONG, variantLabel } from "@/lib/merch";
import { primaryMedia } from "@/lib/merch-media";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your bag — SEDITION MUSIC" },
      {
        name: "description",
        content: "Your SEDITION MUSIC bag: official goods, physical music and tour exclusives.",
      },
      { property: "og:title", content: "Your bag — SEDITION MUSIC" },
      { property: "og:description", content: "Your SEDITION MUSIC bag." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

const tr = (lang: Lang, fr: string, en: string, es: string) =>
  lang === "fr" ? fr : lang === "es" ? es : en;

function CartPage() {
  const { lang } = useLang();
  const { items, subtotal, hasDemoItems, setQuantity, remove } = useCart();
  const currency = items[0]?.product.currency ?? "CAD";

  return (
    <div className="mx-auto max-w-[1600px] px-4 pt-28 pb-20 lg:px-8 lg:pt-36">
      <h1 className="display text-[clamp(2.75rem,11vw,9rem)] leading-[0.82]">
        {tr(lang, "Votre", "Your", "Tu")}
        <span className="block pl-[6vw] text-primary">{tr(lang, "Sac", "Bag", "Bolsa")}</span>
      </h1>

      {items.length === 0 ? (
        <div className="mt-14 border-t border-border pt-8">
          <p className="max-w-xl text-sm text-muted-foreground">
            {tr(lang, "Votre sac est vide.", "Your bag is empty.", "Tu bolsa está vacía.")}
          </p>
          <Link
            to="/shop"
            className="eyebrow mt-8 inline-block bg-primary px-7 py-4 text-primary-foreground"
          >
            SEDITION DROP 001 →
          </Link>
        </div>
      ) : (
        <div className="mt-14 grid gap-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
          <ul>
            {items.map((i) => {
              const m = primaryMedia(i.product);
              return (
                <li
                  key={i.key}
                  className="grid grid-cols-[6rem_1fr_auto] items-start gap-6 border-b border-border py-6 first:border-t"
                >
                  {m ? (
                    <img
                      src={m.url}
                      alt={m.alt[lang]}
                      loading="lazy"
                      className="aspect-square w-24 object-cover"
                    />
                  ) : (
                    <div className="aspect-square w-24 bg-card" />
                  )}
                  <div>
                    <Link
                      to="/shop/$slug"
                      params={{ slug: i.product.slug }}
                      className="display text-2xl hover:text-primary"
                    >
                      {i.product.name}
                    </Link>
                    <p className="eyebrow mt-1 text-muted-foreground">{variantLabel(i.variant)}</p>
                    {i.is_demo && (
                      <p className="eyebrow mt-1 text-amber">
                        {tr(lang, "Aperçu", "Preview", "Vista previa")}
                      </p>
                    )}
                    <div className="mt-3 flex items-center gap-4">
                      <button
                        type="button"
                        aria-label="Decrease"
                        className="display text-xl"
                        onClick={() => setQuantity(i.product_id, i.variant_id, i.quantity - 1)}
                      >
                        −
                      </button>
                      <span className="display text-xl">{i.quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase"
                        className="display text-xl"
                        onClick={() => setQuantity(i.product_id, i.variant_id, i.quantity + 1)}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className="eyebrow ml-4 text-muted-foreground hover:text-primary"
                        onClick={() => remove(i.product_id, i.variant_id)}
                      >
                        {tr(lang, "Retirer", "Remove", "Quitar")}
                      </button>
                    </div>
                  </div>
                  <p className="eyebrow">
                    {i.unit_price !== null ? `${currency} ${i.unit_price * i.quantity}` : "—"}
                  </p>
                </li>
              );
            })}
          </ul>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-baseline justify-between border-t border-border pt-6">
              <span className="eyebrow text-muted-foreground">
                {tr(lang, "Sous-total", "Subtotal", "Subtotal")}
              </span>
              <span className="display text-3xl">
                {subtotal !== null ? `${currency} ${subtotal}` : "—"}
              </span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{SHIPPING_NOTICE_LONG[lang]}</p>
            {hasDemoItems && (
              <p className="eyebrow mt-4 border border-amber p-3 text-amber">
                {tr(
                  lang,
                  "Votre sac contient des articles en aperçu. Ils ne peuvent pas être commandés tant que le drop n'est pas lancé.",
                  "Your bag holds preview items. They can't be ordered until the drop goes live.",
                  "Tu bolsa contiene artículos en vista previa. No se pueden pedir hasta el lanzamiento.",
                )}
              </p>
            )}
            {hasDemoItems || subtotal === null ? (
              <span className="eyebrow mt-8 block cursor-not-allowed bg-muted px-8 py-5 text-center text-muted-foreground">
                {tr(
                  lang,
                  "Paiement bientôt disponible",
                  "Checkout opens at launch",
                  "Pago disponible al lanzamiento",
                )}
              </span>
            ) : (
              <Link
                to="/checkout"
                className="eyebrow mt-8 block bg-primary px-8 py-5 text-center text-primary-foreground"
              >
                {tr(lang, "Passer à la caisse", "Checkout", "Pagar")}
              </Link>
            )}
            <Link
              to="/shop"
              className="eyebrow mt-4 block text-center text-muted-foreground hover:text-primary"
            >
              {tr(lang, "Continuer les achats", "Continue shopping", "Seguir comprando")}
            </Link>
            <p className="eyebrow mt-6 text-center text-muted-foreground/70">
              {SHIPPING_NOTICE[lang]}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
