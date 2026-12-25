import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { pastEvents, upcomingEvents } from "@/lib/content";
import { useLang } from "@/lib/i18n";

const all = [...upcomingEvents, ...pastEvents];

function safeTicketHref(url: string | null) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export const Route = createFileRoute("/tour/$slug")({
  loader: ({ params }) => {
    const event = all.find((e) => e.slug === params.slug);
    if (!event) throw notFound();
    return { event };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Event not found — SEDITION MUSIC" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const e = loaderData.event;
    const title = `${e.title} — ${e.city}, ${e.country} | SEDITION MUSIC`;
    const description = e.description.en;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            name: e.title,
            eventStatus: "https://schema.org/EventScheduled",
            location: {
              "@type": "Place",
              name: e.venue ?? e.city,
              address: `${e.city}, ${e.country}`,
            },
            performer: { "@type": "MusicGroup", name: "SEDITION MUSIC" },
            ...(e.date ? { startDate: e.date } : {}),
          }),
        },
      ],
    };
  },
  component: EventPage,
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center">
      <Link to="/tour" className="eyebrow text-primary underline underline-offset-4">
        Back to tour
      </Link>
    </div>
  ),
});

function EventPage() {
  const { event } = Route.useLoaderData();
  const { t, tr } = useLang();
  const ticketHref = safeTicketHref(event.ticket_url);

  return (
    <div className="stage-glow film-grain min-h-screen px-4 pb-20 pt-32 lg:px-8 lg:pt-44">
      <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        {event.poster_url && (
          <img
            src={event.poster_url}
            alt={`${event.title} poster`}
            className="w-full border border-border object-cover shadow-[var(--shadow-poster)]"
          />
        )}
        <div>
          <Link to="/tour" className="eyebrow text-primary">
            ← {t("nav_tour")}
          </Link>
          <h1 className="display mt-4 text-[clamp(2.75rem,10vw,8rem)]">{event.title}</h1>
          <p className="mt-4 text-lg text-amber">
            {event.venue} — {event.city}, {event.country}
          </p>
          <p className="mt-6 max-w-xl text-muted-foreground">{tr(event.description)}</p>

          {event.support.length > 0 && (
            <div className="mt-8">
              <p className="eyebrow text-muted-foreground">Line-up</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {event.support.map((s: string) => (
                  <li key={s} className="border border-border px-3 py-1 text-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10">
            {event.status === "past" ? (
              <span className="eyebrow border border-border px-6 py-4 text-muted-foreground">
                Archive
              </span>
            ) : event.status === "sold_out" ? (
              <span className="eyebrow border border-cuban px-6 py-4 text-cuban">
                {t("sold_out")}
              </span>
            ) : ticketHref ? (
              <a
                href={ticketHref}
                target="_blank"
                rel="noopener noreferrer"
                className="eyebrow bg-primary px-7 py-4 text-primary-foreground"
              >
                {t("tickets")}
              </a>
            ) : (
              <span className="eyebrow border border-border px-6 py-4 text-muted-foreground">
                {t("notify_me")}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
