import { createFileRoute, Link } from "@tanstack/react-router";
import { shopCategories, products } from "@/lib/content";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/shop/")({
  head: () => ({
    meta: [
      { title: "Shop — SEDITION DROP" },
      {
        name: "description",
        content: "The SEDITION DROP: tees, hoodies, hats, accessories, physical music and tour exclusives.",
      },
      { property: "og:title", content: "Shop — SEDITION DROP" },
      { property: "og:description", content: "Limited SEDITION MUSIC merchandise and physical music." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const { tr, lang } = useLang();

  return (
    <div>
      <header className="stage-glow film-grain border-b border-border px-4 pb-14 pt-32 lg:px-8 lg:pb-20 lg:pt-44">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow text-primary">Merch</p>
          <h1 className="display mt-4 text-[clamp(3rem,13vw,11rem)]">
            Sedition
            <br />
            Drop
          </h1>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-14 lg:px-8 lg:py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shopCategories.map((c, i) => (
            <div
              key={c.id}
              className={`flex min-h-48 flex-col justify-between border border-border bg-card p-6 ${
                i === 0 ? "lg:col-span-2 lg:min-h-72" : ""
              }`}
            >
              <span className="eyebrow text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="display text-3xl">{tr(c.label)}</p>
                <p className="mt-1 text-sm text-muted-foreground">{tr(c.note)}</p>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <div className="mt-12 border border-dashed border-border p-8">
            <p className="eyebrow text-amber">
              {lang === "fr" ? "Catalogue en préparation" : lang === "es" ? "Catálogo en preparación" : "Catalogue in preparation"}
            </p>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
              {lang === "fr"
                ? "Aucun produit, prix ou stock n'est inventé. Les articles apparaîtront dès qu'ils seront saisis dans l'administration boutique."
                : lang === "es"
                  ? "No se inventa ningún producto, precio ni inventario. Los artículos aparecerán cuando se carguen en el panel."
                  : "No product, price or inventory is invented. Items appear as soon as they are entered in the store admin."}
            </p>
            <Link to="/" className="eyebrow mt-6 inline-block text-primary underline underline-offset-4">
              ← Home
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
