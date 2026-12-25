import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { tiers, media } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/site/Motion";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Sedition Crew — access beyond the stage" },
      {
        name: "description",
        content:
          "Join the Sedition Crew: early access, exclusive media, member drops and the road journal.",
      },
      { property: "og:title", content: "Sedition Crew — access beyond the stage" },
      { property: "og:description", content: "Backstage access to SEDITION MUSIC." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CrewPage,
});

const TIER_IMAGE: Record<string, string> = {
  free: media.posterFiesta,
  backstage: media.nightlife,
  vip: media.heroCar,
};

function CrewPage() {
  const { tr, lang } = useLang();
  const [active, setActive] = useState(tiers.find((t) => t.highlight)?.id ?? tiers[0]!.id);
  const tier = tiers.find((t) => t.id === active)!;

  return (
    <div>
      <header className="relative min-h-[85svh] overflow-hidden border-b border-border">
        <img
          src={media.nightlife}
          alt="Sedition Music live"
          className="absolute inset-0 size-full scale-105 object-cover opacity-65 animate-drift"
          fetchPriority="high"
        />
        <div className="absolute inset-0 scrim" aria-hidden />
        <div className="relative mx-auto flex min-h-[85svh] max-w-[1600px] flex-col justify-end px-4 pb-12 lg:px-8 lg:pb-16">
          <h1 className="display text-[clamp(3.5rem,16vw,14rem)] leading-[0.78]">
            Sedition
            <span className="block pl-[8vw] text-primary">Crew</span>
          </h1>
          <p className="display mt-6 text-[clamp(1.25rem,4vw,2.5rem)] leading-[1] text-foreground/80">
            Access
            <br />
            beyond
            <br />
            the stage.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-14 lg:px-8 lg:py-20">
        {/* Tier index — one selector, never three identical cards */}
        <div className="flex flex-col gap-0 border-t border-border lg:flex-row">
          {tiers.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(t.id)}
              aria-pressed={active === t.id}
              className={`flex flex-1 items-end justify-between gap-6 border-b border-border px-1 py-6 text-left transition-colors lg:border-r lg:px-6 ${
                active === t.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span className="display text-3xl">{String(i + 1).padStart(2, "0")}</span>
              <span
                className={`display text-[clamp(1.75rem,5vw,3.5rem)] leading-none ${active === t.id ? "text-primary" : ""}`}
              >
                {t.name}
              </span>
            </button>
          ))}
        </div>

        {/* Selected tier content */}
        <Reveal
          key={tier.id}
          className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-20"
        >
          <img
            src={TIER_IMAGE[tier.id] ?? media.nightlife}
            alt={`${tier.name} tier`}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
          <div className="lg:pt-6">
            <div className="flex items-baseline justify-between gap-6 border-b border-border pb-5">
              <p className="display text-[clamp(2.5rem,8vw,6rem)] leading-none">{tier.name}</p>
              <p className="eyebrow text-right text-muted-foreground">
                {tier.price === 0
                  ? lang === "fr"
                    ? "Gratuit"
                    : lang === "es"
                      ? "Gratis"
                      : "Free"
                  : tier.price !== null
                    ? `CAD ${tier.price} / ${lang === "fr" ? "mois" : lang === "es" ? "mes" : "month"}`
                    : lang === "fr"
                      ? "Tarif à confirmer"
                      : lang === "es"
                        ? "Precio por confirmar"
                        : "Price to be confirmed"}
              </p>
            </div>

            <ul className="mt-8 space-y-4">
              {tier.benefits.map((b, i) => (
                <li key={i} className="flex gap-6 border-b border-border pb-4">
                  <span className="eyebrow text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="display text-2xl">{tr(b)}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              disabled
              aria-describedby="membership-unavailable"
              className="eyebrow mt-10 inline-block cursor-not-allowed bg-primary/40 px-8 py-5 text-primary-foreground"
            >
              {lang === "fr"
                ? `Rejoindre ${tier.name}`
                : lang === "es"
                  ? `Unirse a ${tier.name}`
                  : `Join ${tier.name}`}{" "}
              — {lang === "fr" ? "bientôt" : lang === "es" ? "próximamente" : "coming soon"}
            </button>
            <p
              id="membership-unavailable"
              role="status"
              className="mt-4 max-w-xl text-xs text-muted-foreground"
            >
              {lang === "fr"
                ? "L'inscription des membres n'est pas encore disponible : l'authentification sécurisée et l'attribution des avantages doivent d'abord être configurées et vérifiées. Aucun compte ne sera créé depuis ce bouton."
                : lang === "es"
                  ? "El registro de miembros aún no está disponible: primero deben configurarse y verificarse la autenticación segura y la asignación de beneficios. Este botón no creará ninguna cuenta."
                  : "Member registration is not available yet: secure authentication and benefit assignment must be configured and verified first. This button will not create an account."}
            </p>

            {tier.price === null && (
              <p className="mt-4 text-xs text-muted-foreground">
                {lang === "fr"
                  ? "Le tarif et l'adhésion payante s'activeront lorsque la facturation sera configurée."
                  : lang === "es"
                    ? "El precio y la suscripción se activarán cuando se configure la facturación."
                    : "Pricing and paid joining activate once billing is configured."}
              </p>
            )}
          </div>
        </Reveal>

        {/* Member content preview */}
        <section className="mt-24">
          <p className="eyebrow text-muted-foreground">
            {lang === "fr" ? "À l'intérieur" : lang === "es" ? "Dentro" : "Inside the crew"}
          </p>
          <div className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {[
              { fr: "Coulisses", en: "Behind the scenes", es: "Detrás de escena" },
              { fr: "Journal de tournée", en: "Tour journal", es: "Diario de gira" },
              { fr: "Drops en avance", en: "Early drops", es: "Drops anticipados" },
              { fr: "Médias membres", en: "Member media", es: "Medios de miembros" },
            ].map((x) => (
              <div key={x.en} className="flex min-h-52 flex-col justify-between bg-background p-6">
                <span className="eyebrow text-amber">
                  {lang === "fr" ? "Membres" : lang === "es" ? "Miembros" : "Members only"}
                </span>
                <span className="display text-3xl leading-[0.95]">{x[lang]}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-xl text-xs text-muted-foreground">
            {lang === "fr"
              ? "Le contenu réservé apparaîtra ici une fois publié. Aucun avantage n'est promis avant d'être activé par l'artiste."
              : lang === "es"
                ? "El contenido exclusivo aparecerá aquí cuando se publique. No se promete ningún beneficio antes de activarse."
                : "Member content appears here once published. No benefit is promised before the artist enables it."}
          </p>
        </section>
      </div>
    </div>
  );
}
