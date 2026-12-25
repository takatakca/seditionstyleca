import { createFileRoute, Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { SHIPPING_NOTICE_LONG, variantLabel } from "@/lib/merch";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — SEDITION MUSIC" },
      { name: "description", content: "Review your SEDITION MUSIC order before payment." },
      { property: "og:title", content: "Checkout — SEDITION MUSIC" },
      { property: "og:description", content: "Review your SEDITION MUSIC order before payment." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { lang, tr } = useLang();
  const { items, subtotal, hasDemoItems } = useCart();
  const currency = items[0]?.product.currency ?? "CAD";
  const t = (fr: string, en: string, es: string) => (lang === "fr" ? fr : lang === "es" ? es : en);

  return (
    <div className="mx-auto max-w-[1200px] px-4 pb-20 pt-28 lg:px-8 lg:pt-36">
      <h1 className="display text-[clamp(2.75rem,10vw,8rem)] leading-[0.82]">
        {t("Paiement", "Checkout", "Pago")}
      </h1>

      {items.length === 0 ? (
        <p className="mt-12 text-sm text-muted-foreground">
          {t("Votre sac est vide.", "Your bag is empty.", "Tu bolsa está vacía.")}{" "}
          <Link to="/shop" className="text-primary underline underline-offset-4">
            Shop →
          </Link>
        </p>
      ) : (
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <ul className="divide-y divide-border border-y border-border">
            {items.map((i) => (
              <li key={i.key} className="flex justify-between gap-4 py-4 text-sm">
                <span>
                  <span className="display text-lg">{i.product.name}</span>
                  <span className="block text-muted-foreground">
                    {variantLabel(i.variant)} × {i.quantity}
                  </span>
                </span>
                <span>
                  {i.unit_price !== null
                    ? `${currency} ${(i.unit_price * i.quantity).toFixed(2)}`
                    : "—"}
                </span>
              </li>
            ))}
          </ul>
          <aside className="space-y-6">
            <div className="flex justify-between border-b border-border pb-3">
              <span className="eyebrow text-muted-foreground">
                {t("Sous-total", "Subtotal", "Subtotal")}
              </span>
              <span>{subtotal !== null ? `${currency} ${subtotal.toFixed(2)}` : "—"}</span>
            </div>
            <p className="text-sm text-amber">{tr(SHIPPING_NOTICE_LONG)}</p>
            {hasDemoItems ? (
              <p className="border border-primary/40 p-4 text-sm text-muted-foreground">
                {t(
                  "Aperçu de la collection : ces articles ne sont pas encore en vente. Le paiement ouvrira au lancement officiel.",
                  "Collection preview: these pieces are not on sale yet. Payment opens at the official launch.",
                  "Vista previa: estas piezas aún no están a la venta. El pago abrirá en el lanzamiento oficial.",
                )}
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">
                {t(
                  "Le paiement sécurisé ouvrira bientôt.",
                  "Secure payment opens soon.",
                  "El pago seguro abrirá pronto.",
                )}
              </p>
            )}
            <button
              type="button"
              disabled
              className="eyebrow w-full bg-primary/40 px-7 py-4 text-primary-foreground"
            >
              {t("Payer", "Pay", "Pagar")}
            </button>
            <Link
              to="/cart"
              className="eyebrow block text-center text-muted-foreground hover:text-primary"
            >
              ← {t("Retour au sac", "Back to bag", "Volver a la bolsa")}
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
