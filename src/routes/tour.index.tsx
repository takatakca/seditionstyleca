import { createFileRoute, Link } from "@tanstack/react-router";
import { Bell } from "lucide-react";
import { upcomingEvents, pastEvents } from "@/lib/content";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/tour/")({
  head: () => ({
    meta: [
      { title: "Tour — SEDITION MUSIC live dates" },
      {
        name: "description",
        content: "SEDITION MUSIC live: upcoming shows, VIP, and the tour archive between Montréal, Matanzas and Havana.",
      },
      { property: "og:title", content: "Tour — SEDITION MUSIC live dates" },
      { property: "og:description", content: "Upcoming shows and tour archive from Montréal to Havana." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TourPage,
});

function TourPage() {
  const { t, tr, lang } = useLang();

  return (
    <div>
      <header className="stage-glow film-grain border-b border-border px-4 pb-14 pt-32 lg:px-8 lg:pb-20 lg:pt-44">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow text-amber">Live</p>
          <h1 className="display mt-4 text-[clamp(3rem,13vw,11rem)]">
            Sedition
            <br />
            Live
          </h1>
          <p className="mt-6 max-w-xl text-muted-foreground">
            {lang === "fr"
              ? "De Montréal à La Havane et au-delà."
              : lang === "es"
                ? "De Montreal a La Habana y más allá."
                : "From Montréal to Havana and beyond."}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-14 lg:px-8 lg:py-20">
        <h2 className="eyebrow text-muted-foreground">
          {lang === "fr" ? "À venir" : lang === "es" ? "Próximas" : "Upcoming"}
        </h2>
        {upcomingEvents.length === 0 ? (
          <div className="mt-6 flex flex-col items-start gap-6 border border-dashed border-border p-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-muted-foreground">
              {lang === "fr"
                ? "Aucune date confirmée publiquement. Inscrivez-vous pour être averti dès l'annonce."
                : lang === "es"
                  ? "No hay fechas confirmadas públicamente. Regístrate para recibir el aviso."
                  : "No publicly confirmed dates yet. Sign up to be alerted at announcement."}
            </p>
            <Link to="/" hash="newsletter" className="eyebrow inline-flex shrink-0 items-center gap-2 bg-amber px-6 py-4 text-amber-foreground">
              <Bell className="size-4" /> {t("notify_me")}
            </Link>
          </div>
        ) : null}

        <h2 className="eyebrow mt-16 text-muted-foreground">
          {lang === "fr" ? "Archives de tournée" : lang === "es" ? "Archivo de gira" : "Tour archive"}
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pastEvents.map((e) => (
            <Link key={e.id} to="/tour/$slug" params={{ slug: e.slug }} className="group border border-border bg-card">
              {e.poster_url && (
                <img
                  src={e.poster_url}
                  alt={`${e.title} poster`}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              )}
              <div className="p-5">
                <p className="display text-2xl group-hover:text-primary">{e.title}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {e.venue} — {e.city}, {e.country}
                </p>
                <p className="mt-3 text-xs text-muted-foreground">{tr(e.description)}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
