import { createFileRoute, Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your bag — SEDITION MUSIC" },
      { name: "description", content: "Your SEDITION MUSIC bag: official goods, physical music and tour exclusives." },
      { property: "og:title", content: "Your bag — SEDITION MUSIC" },
      { property: "og:description", content: "Your SEDITION MUSIC bag." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { lang } = useLang();
  const items: { id: string; name: string; variant: string; qty: number; price: number; image: string | null }[] = [];
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="mx-auto max-w-[1600px] px-4 pt-28 pb-20 lg:px-8 lg:pt-36">
      <h1 className="display text-[clamp(2.75rem,11vw,9rem)] leading-[0.82]">
        Your
        <span className="block pl-[6vw] text-primary">Bag</span>
      </h1>

      {items.length === 0 ? (
        <div className="mt-14 border-t border-border pt-8">
          <p className="max-w-xl text-sm text-muted-foreground">
            {lang === "fr"
              ? "Votre sac est vide. Le catalogue apparaîtra dès qu'il sera saisi — aucun produit n'est inventé."
              : lang === "es"
                ? "Tu bolsa está vacía. El catálogo aparecerá cuando se cargue — no se inventa ningún producto."
                : "Your bag is empty. The catalogue appears as soon as it is entered — nothing is invented."}
          </p>
          <Link to="/shop" className="eyebrow mt-8 inline-block bg-primary px-7 py-4 text-primary-foreground">
            {lang === "fr" ? "Continuer les achats" : lang === "es" ? "Seguir comprando" : "Continue shopping"}
          </Link>
        </div>
      ) : (
        <div className="mt-14 grid gap-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
          <ul>
            {items.map((i) => (
              <li key={i.id} className="grid grid-cols-[6rem_1fr_auto] items-start gap-6 border-b border-border py-6 first:border-t">
                {i.image && <img src={i.image} alt={i.name} loading="lazy" className="aspect-square w-24 object-cover" />}
                <div>
                  <p className="display text-2xl">{i.name}</p>
                  <p className="eyebrow mt-1 text-muted-foreground">{i.variant}</p>
                  <p className="eyebrow mt-1 text-muted-foreground">× {i.qty}</p>
                </div>
                <p className="eyebrow">CAD {i.price * i.qty}</p>
              </li>
            ))}
          </ul>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-baseline justify-between border-t border-border pt-6">
              <span className="eyebrow text-muted-foreground">
                {lang === "fr" ? "Sous-total" : lang === "es" ? "Subtotal" : "Subtotal"}
              </span>
              <span className="display text-3xl">CAD {subtotal}</span>
            </div>
            <Link to="/checkout" className="eyebrow mt-8 block bg-primary px-8 py-5 text-center text-primary-foreground">
              {lang === "fr" ? "Passer à la caisse" : lang === "es" ? "Pagar" : "Checkout"}
            </Link>
            <Link to="/shop" className="eyebrow mt-4 block text-center text-muted-foreground hover:text-primary">
              {lang === "fr" ? "Continuer les achats" : lang === "es" ? "Seguir comprando" : "Continue shopping"}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
