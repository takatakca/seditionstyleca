import { createFileRoute, Link } from "@tanstack/react-router";
import { impactCampaigns } from "@/lib/content";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/impact/")({
  head: () => ({
    meta: [
      { title: "Impact — SEDITION gives back in Cuba" },
      {
        name: "description",
        content:
          "Community work, clothing and food support, and youth music projects carried out by SEDITION MUSIC in Cuba.",
      },
      { property: "og:title", content: "Impact — SEDITION gives back in Cuba" },
      { property: "og:description", content: "Community projects between Québec and Cuba." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ImpactPage,
});

function ImpactPage() {
  const { t, tr, lang } = useLang();

  return (
    <div>
      <header className="stage-glow film-grain border-b border-border px-4 pb-14 pt-32 lg:px-8 lg:pb-20 lg:pt-44">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow text-amber">Sedition gives back</p>
          <h1 className="display mt-4 text-[clamp(3rem,12vw,10rem)]">
            Music.
            <br />
            People.
            <br />
            <span className="text-primary">Cuba.</span>
          </h1>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-14 lg:px-8 lg:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {impactCampaigns.map((c) => (
            <Link key={c.id} to="/impact/$slug" params={{ slug: c.slug }} className="group border border-border bg-card">
              {c.image_url && (
                <img src={c.image_url} alt={tr(c.title)} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              )}
              <div className="p-6">
                <p className="display text-2xl group-hover:text-primary">{tr(c.title)}</p>
                <p className="mt-2 text-sm text-muted-foreground">{tr(c.summary)}</p>
                <p className="eyebrow mt-4 text-muted-foreground">
                  {lang === "fr" ? "Objectif et montants : à saisir" : lang === "es" ? "Meta y montos: por cargar" : "Goal and amounts: to be entered"}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link to="/donate" className="eyebrow bg-cuban px-7 py-4 text-cuban-foreground">
            {t("donate")}
          </Link>
          <Link to="/contact" className="eyebrow border border-border px-7 py-4 hover:border-primary hover:text-primary">
            {t("volunteer")}
          </Link>
        </div>

        <p className="mt-10 max-w-3xl text-xs text-muted-foreground">
          {lang === "fr"
            ? "Aucun reçu fiscal n'est offert tant que l'admissibilité n'a pas été configurée et validée juridiquement."
            : lang === "es"
              ? "No se ofrecen recibos fiscales hasta que la elegibilidad sea configurada y validada legalmente."
              : "No charitable tax receipts are offered until eligibility is configured and legally validated."}
        </p>
      </div>
    </div>
  );
}
