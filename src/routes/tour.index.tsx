import { createFileRoute, Link } from "@tanstack/react-router";
import { upcomingEvents, pastEvents, media } from "@/lib/content";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/tour/")({
  head: () => ({
    meta: [
      { title: "On the road — SEDITION MUSIC live dates" },
      {
        name: "description",
        content:
          "SEDITION MUSIC live: upcoming shows, VIP, and the tour archive between Montréal, Matanzas and Havana.",
      },
      { property: "og:title", content: "On the road — SEDITION MUSIC live dates" },
      {
        property: "og:description",
        content: "Upcoming shows and tour archive from Montréal to Havana.",
      },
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
      <header className="relative min-h-[90svh] overflow-hidden">
        <img
          src={media.nightlife}
          alt="Sedition on the road in Cuba"
          className="absolute inset-0 size-full scale-105 object-cover animate-drift"
          fetchPriority="high"
        />
        <div className="absolute inset-0 scrim" aria-hidden />
        <div className="relative mx-auto flex min-h-[90svh] max-w-[1600px] flex-col justify-end px-4 pb-14 lg:px-8 lg:pb-20">
          <h1 className="display text-[clamp(3.5rem,17vw,15rem)] leading-[0.78]">
            On
            <span className="block pl-[10vw]">the</span>
            <span className="block pl-[20vw] text-primary">Road</span>
          </h1>
          <p className="mt-6 max-w-md text-sm text-foreground/80">
            {lang === "fr"
              ? "De Montréal à La Havane et au-delà."
              : lang === "es"
                ? "De Montreal a La Habana y más allá."
                : "From Montréal to Havana and beyond."}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-14 lg:px-8 lg:py-20">
        <p className="eyebrow text-muted-foreground">
          {lang === "fr" ? "À venir" : lang === "es" ? "Próximas" : "Upcoming"}
        </p>

        {upcomingEvents.length === 0 ? (
          <div className="mt-6 flex flex-col gap-5 border-y border-border py-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-muted-foreground">
              {lang === "fr"
                ? "Aucune date confirmée publiquement. Inscrivez-vous pour être averti dès l'annonce."
                : lang === "es"
                  ? "No hay fechas confirmadas públicamente. Regístrate para recibir el aviso."
                  : "No publicly confirmed dates yet. Sign up to be alerted at announcement."}
            </p>
            <Link
              to="/"
              hash="newsletter"
              className="eyebrow shrink-0 bg-amber px-6 py-4 text-amber-foreground"
            >
              {t("notify_me")}
            </Link>
          </div>
        ) : (
          <div className="mt-6">
            {upcomingEvents.map((e) => (
              <TourRow
                key={e.id}
                slug={e.slug}
                date={e.date}
                city={e.city}
                country={e.country}
                title={e.title}
                venue={e.venue}
                poster={e.poster_url}
                cta={t("tickets")}
              />
            ))}
          </div>
        )}

        <p className="eyebrow mt-20 text-muted-foreground">
          {lang === "fr"
            ? "Archives de tournée"
            : lang === "es"
              ? "Archivo de gira"
              : "Tour archive"}
        </p>
        <div className="mt-4">
          {pastEvents.map((e) => (
            <TourRow
              key={e.id}
              slug={e.slug}
              date={e.date}
              city={e.city}
              country={e.country}
              title={e.title}
              venue={e.venue}
              poster={e.poster_url}
              cta="View"
            />
          ))}
        </div>

        {/* The Fiesta poster treated as a physical printed object, not an image card. */}
        {pastEvents[0]?.poster_url && (
          <div className="mt-20 grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] lg:items-end">
            <img
              src={pastEvents[0].poster_url}
              alt={`${pastEvents[0].title} concert poster`}
              loading="lazy"
              className="paper w-full max-w-md rotate-[-1.5deg] object-cover transition-transform duration-700 hover:rotate-0"
            />
            <div>
              <p className="eyebrow text-amber">Poster</p>
              <p className="display mt-3 text-[clamp(2rem,7vw,5rem)] leading-[0.9]">
                {pastEvents[0].title}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">{tr(pastEvents[0].description)}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function TourRow({
  slug,
  date,
  city,
  country,
  title,
  venue,
  poster,
  cta,
}: {
  slug: string;
  date: string | null;
  city: string;
  country: string;
  title: string;
  venue: string | null;
  poster: string | null;
  cta: string;
}) {
  const day = date ? new Date(date).getDate() : null;
  const month = date ? new Date(date).toLocaleString("en", { month: "short" }).toUpperCase() : null;

  return (
    <Link
      to="/tour/$slug"
      params={{ slug }}
      className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-6 border-b border-border py-6 first:border-t"
    >
      <div className="w-16 shrink-0">
        <p className="display text-4xl leading-none">{day ?? "—"}</p>
        <p className="eyebrow mt-1 text-muted-foreground">{month ?? "TBA"}</p>
      </div>
      <div className="min-w-0">
        <p className="display truncate text-[clamp(1.75rem,6vw,4rem)] leading-[0.95] transition-colors group-hover:text-primary">
          {city}, {country}
        </p>
        <p className="mt-1 truncate text-sm text-muted-foreground">
          {title}
          {venue ? ` — ${venue}` : ""}
        </p>
      </div>
      <span className="eyebrow shrink-0 text-amber transition-transform group-hover:translate-x-1">
        {cta} →
      </span>
      {poster && (
        <img
          src={poster}
          alt=""
          aria-hidden
          loading="lazy"
          className="pointer-events-none absolute top-1/2 right-40 hidden h-44 -translate-y-1/2 rotate-[-3deg] object-cover opacity-0 shadow-[var(--shadow-poster)] transition-all duration-500 group-hover:rotate-0 group-hover:opacity-100 lg:block"
        />
      )}
    </Link>
  );
}
