import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { impactCampaigns, media } from "@/lib/content";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Give with purpose — SEDITION MUSIC" },
      {
        name: "description",
        content:
          "Support the community work SEDITION MUSIC carries out in Cuba. One-time or monthly giving.",
      },
      { property: "og:title", content: "Give with purpose — SEDITION MUSIC" },
      { property: "og:description", content: "Support the work in Cuba: one-time or monthly." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DonatePage,
});

const AMOUNTS = [25, 50, 100, 250];
const CURRENCY = "CAD";

function DonatePage() {
  const { tr, lang } = useLang();
  const [freq, setFreq] = useState<"once" | "monthly">("once");
  const [amount, setAmount] = useState<number | "custom">(50);
  const [custom, setCustom] = useState("");
  const [campaign, setCampaign] = useState(impactCampaigns[0]?.slug ?? "");

  const activeCampaigns = impactCampaigns.filter((c) => c.status === "active");
  // Fail closed: campaign publication alone is not a payment integration.
  // Keep donations disabled until a verified server-side checkout is implemented.
  const donationCheckoutConfigured = false;
  const payable = donationCheckoutConfigured && activeCampaigns.length > 0;

  return (
    <div>
      <header className="relative min-h-[70svh] overflow-hidden border-b border-border">
        <img
          src={media.nightlife}
          alt="Sedition community work in Cuba"
          className="absolute inset-0 size-full scale-105 object-cover opacity-70 animate-drift"
          fetchPriority="high"
        />
        <div className="absolute inset-0 scrim" aria-hidden />
        <div className="relative mx-auto flex min-h-[70svh] max-w-[1600px] flex-col justify-end px-4 pb-12 lg:px-8 lg:pb-16">
          <h1 className="display text-[clamp(3rem,13vw,11rem)] leading-[0.8]">
            Give
            <span className="block pl-[8vw] text-cuban">with purpose.</span>
          </h1>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1600px] gap-16 px-4 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-24 lg:px-8 lg:py-20">
        <form
          className="max-w-xl"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          {/* Frequency — segmented editorial control, not pills */}
          <fieldset>
            <legend className="eyebrow text-muted-foreground">
              {lang === "fr" ? "Fréquence" : lang === "es" ? "Frecuencia" : "Frequency"}
            </legend>
            <div className="mt-3 grid grid-cols-2 border border-border">
              {(["once", "monthly"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFreq(f)}
                  aria-pressed={freq === f}
                  className={`eyebrow px-6 py-5 transition-colors ${
                    freq === f
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f === "once"
                    ? lang === "fr"
                      ? "Une fois"
                      : lang === "es"
                        ? "Una vez"
                        : "One time"
                    : lang === "fr"
                      ? "Mensuel"
                      : lang === "es"
                        ? "Mensual"
                        : "Monthly"}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Amount */}
          <fieldset className="mt-10">
            <legend className="eyebrow text-muted-foreground">
              {lang === "fr"
                ? `Montant (${CURRENCY})`
                : lang === "es"
                  ? `Monto (${CURRENCY})`
                  : `Amount (${CURRENCY})`}
            </legend>
            <div className="mt-3 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-5">
              {AMOUNTS.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAmount(a)}
                  aria-pressed={amount === a}
                  className={`display px-4 py-6 text-2xl transition-colors ${
                    amount === a
                      ? "bg-foreground text-background"
                      : "bg-background text-foreground hover:text-primary"
                  }`}
                >
                  ${a}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setAmount("custom")}
                aria-pressed={amount === "custom"}
                className={`eyebrow px-4 py-6 transition-colors ${
                  amount === "custom"
                    ? "bg-foreground text-background"
                    : "bg-background text-muted-foreground hover:text-foreground"
                }`}
              >
                {lang === "fr" ? "Autre" : lang === "es" ? "Otro" : "Custom"}
              </button>
            </div>
            {amount === "custom" && (
              <label className="mt-4 block">
                <span className="sr-only">
                  {lang === "fr" ? "Montant personnalisé" : "Custom amount"}
                </span>
                <input
                  type="number"
                  min={1}
                  inputMode="decimal"
                  value={custom}
                  onChange={(e) => setCustom(e.target.value)}
                  placeholder={`${CURRENCY} —`}
                  className="display w-full border-b border-border bg-transparent pb-3 text-3xl outline-none focus:border-primary"
                />
              </label>
            )}
          </fieldset>

          {/* Campaign */}
          {activeCampaigns.length > 1 && (
            <fieldset className="mt-10">
              <legend className="eyebrow text-muted-foreground">
                {lang === "fr" ? "Destination" : lang === "es" ? "Destino" : "Campaign"}
              </legend>
              <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
                {activeCampaigns.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCampaign(c.slug)}
                    aria-pressed={campaign === c.slug}
                    className={`eyebrow ${campaign === c.slug ? "text-primary underline underline-offset-8" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    {tr(c.title)}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <button
            type="submit"
            disabled={!payable}
            aria-describedby="donation-unavailable"
            className="eyebrow mt-12 w-full bg-cuban px-8 py-5 text-cuban-foreground disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
          >
            {lang === "fr"
              ? "Continuer vers le don"
              : lang === "es"
                ? "Continuar con la donación"
                : "Continue to donation"}
          </button>

          <p id="donation-unavailable" role="status" className="mt-4 text-xs text-muted-foreground">
            {lang === "fr"
              ? "Les dons en ligne ne sont pas encore disponibles. Aucune transaction ne sera effectuée tant qu'un paiement sécurisé côté serveur n'aura pas été configuré et vérifié."
              : lang === "es"
                ? "Las donaciones en línea aún no están disponibles. No se realizará ninguna transacción hasta que se configure y verifique un pago seguro del lado del servidor."
                : "Online donations are not available yet. No transaction will be made until secure server-side payment processing is configured and verified."}
          </p>
        </form>

        <aside className="lg:pt-4">
          <p className="eyebrow text-muted-foreground">
            {lang === "fr" ? "Où va l'argent" : lang === "es" ? "Adónde va" : "Where it goes"}
          </p>
          <p className="display mt-4 text-[clamp(1.5rem,4vw,2.75rem)] leading-[1.05]">
            {lang === "fr"
              ? "Cuba n'est pas une campagne. C'est une partie de l'histoire."
              : lang === "es"
                ? "Cuba no es una campaña. Es parte de la historia."
                : "Cuba is not a campaign. It's part of the story."}
          </p>
          <ul className="mt-8 space-y-4 border-t border-border pt-6">
            {impactCampaigns.map((c) => (
              <li key={c.id}>
                <Link
                  to="/impact/$slug"
                  params={{ slug: c.slug }}
                  className="group flex items-baseline justify-between gap-6 border-b border-border pb-4"
                >
                  <span className="display text-2xl group-hover:text-primary">{tr(c.title)}</span>
                  <span className="eyebrow text-muted-foreground">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-xs text-muted-foreground">
            {lang === "fr"
              ? "Aucun reçu fiscal n'est émis. Aucun total collecté n'est affiché tant qu'il n'est pas vérifié."
              : lang === "es"
                ? "No se emiten recibos fiscales. No se muestran totales recaudados sin verificar."
                : "No tax receipts are issued. No raised totals are displayed until verified."}
          </p>
        </aside>
      </div>
    </div>
  );
}
