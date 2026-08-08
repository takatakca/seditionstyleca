import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Play, ArrowRight, Bell } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { Sleeve, ListenButton } from "@/components/site/Listen";
import {
  featuredRelease,
  releases,
  upcomingEvents,
  pastEvents,
  roadEntries,
  shopCategories,
  impactCampaigns,
  storyChapters,
  tiers,
  videos,
  media,
} from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SEDITION MUSIC — Québec × Cuba | Official artist platform" },
      {
        name: "description",
        content:
          "SEDITION MUSIC official site: new release Muevelo, live dates, music videos, the drop, and the Cuba impact projects. Québec × Cuba, music without borders.",
      },
      { property: "og:title", content: "SEDITION MUSIC — Québec × Cuba" },
      {
        property: "og:description",
        content: "New music, live shows, merch and the Cuba impact projects from SEDITION MUSIC.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MusicGroup",
          name: "SEDITION MUSIC",
          genre: "Hip-Hop/Rap",
          description: "Québécois / Cuban-connected hip-hop and rap artist.",
        }),
      },
    ],
  }),
  component: Home,
});

function SectionHeading({
  eyebrow,
  title,
  sub,
  tone = "default",
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  tone?: "default" | "amber";
}) {
  return (
    <div className="max-w-4xl">
      {eyebrow && (
        <p className={`eyebrow ${tone === "amber" ? "text-amber" : "text-primary"}`}>{eyebrow}</p>
      )}
      <h2 className="display mt-4 text-[clamp(2.5rem,8vw,7rem)] whitespace-pre-line">{title}</h2>
      {sub && <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">{sub}</p>}
    </div>
  );
}

function Home() {
  const { t, tr, lang } = useLang();

  return (
    <div className="overflow-x-clip">
      {/* A — HERO */}
      <section className="relative flex min-h-[92svh] flex-col justify-end overflow-hidden film-grain">
        <img
          src={media.heroCar}
          alt="SEDITION MUSIC — the artist in a Cuban street in front of a blue classic Ford"
          className="absolute inset-0 size-full object-cover object-[60%_40%] animate-drift"
          fetchPriority="high"
        />
        <div className="absolute inset-0 scrim" aria-hidden />
        <div className="absolute inset-0 stage-glow opacity-70" aria-hidden />

        <div className="relative mx-auto w-full max-w-[1600px] px-4 pb-16 pt-32 lg:px-8 lg:pb-24">
          <p className="eyebrow text-primary">{t("new_release")} — {featuredRelease.title}</p>
          <h1 className="display mt-4 text-[clamp(3.5rem,17vw,15rem)]">
            Sedition
            <br />
            Music
          </h1>
          <p className="display mt-4 text-[clamp(1.25rem,4vw,2.5rem)] text-amber">Québec × Cuba</p>
          <p className="mt-4 max-w-md text-base text-foreground/85">
            {lang === "fr"
              ? "La musique sans frontières."
              : lang === "es"
                ? "Música sin fronteras."
                : "Music without borders."}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ListenButton
              release={featuredRelease}
              label={t("listen_now")}
              className="eyebrow bg-primary px-7 py-4 text-primary-foreground transition-colors hover:bg-amber"
            />
            <Link
              to="/tour"
              className="eyebrow border border-foreground/40 px-7 py-4 text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {t("tickets")}
            </Link>
            <Link to="/videos" className="eyebrow inline-flex items-center gap-2 px-2 py-4 text-foreground/80 hover:text-primary">
              <Play className="size-4" /> {t("watch")}
            </Link>
          </div>
        </div>

        <div className="relative mx-auto hidden w-full max-w-[1600px] px-8 pb-8 lg:block" aria-hidden>
          <div className="h-16 w-px overflow-hidden bg-border">
            <div className="h-6 w-px bg-primary animate-scroll-cue" />
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="border-y border-border bg-surface py-3">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-10">
              {["Muevelo — out now", "Québec × Cuba", "Sedition Crew", "Music without borders", "Matanzas · Montréal"].map(
                (s) => (
                  <span key={s} className="eyebrow text-muted-foreground">
                    {s}
                  </span>
                ),
              )}
            </div>
          ))}
        </div>
      </div>

      {/* B — LATEST DROP */}
      <section className="stage-glow border-b border-border px-4 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <div className="group relative">
            <div className="transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:perspective(1200px)_rotateY(-12deg)_rotateX(4deg)]">
              <Sleeve release={featuredRelease} className="shadow-[var(--shadow-poster)]" />
            </div>
          </div>
          <div>
            <p className="eyebrow text-primary">{t("new_release")}</p>
            <h2 className="display mt-4 text-[clamp(3rem,11vw,9rem)]">{featuredRelease.title}</h2>
            <p className="mt-3 text-lg text-amber">
              SEDITION{featuredRelease.featuring ? ` feat. ${featuredRelease.featuring}` : ""}
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6 text-sm sm:grid-cols-3">
              <div>
                <dt className="eyebrow text-muted-foreground">Type</dt>
                <dd className="mt-1 capitalize">{featuredRelease.type}</dd>
              </div>
              <div>
                <dt className="eyebrow text-muted-foreground">Genre</dt>
                <dd className="mt-1">{featuredRelease.genre}</dd>
              </div>
              <div>
                <dt className="eyebrow text-muted-foreground">Date</dt>
                <dd className="mt-1">{featuredRelease.release_date ?? "—"}</dd>
              </div>
            </dl>
            <p className="mt-6 max-w-xl text-muted-foreground">{tr(featuredRelease.description)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ListenButton
                release={featuredRelease}
                className="eyebrow bg-primary px-7 py-4 text-primary-foreground transition-colors hover:bg-amber"
              />
              <Link
                to="/music/$slug"
                params={{ slug: featuredRelease.slug }}
                className="eyebrow border border-border px-7 py-4 transition-colors hover:border-primary hover:text-primary"
              >
                {t("details")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* C — MUSIC CATALOG */}
      <section className="border-b border-border px-4 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-[1600px]">
          <SectionHeading eyebrow="Catalogue" title={"The\nMusic"} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {releases.map((r) => (
              <Link
                key={r.id}
                to="/music/$slug"
                params={{ slug: r.slug }}
                className="group block focus-visible:outline-none"
              >
                <div className="overflow-hidden transition-transform duration-500 group-hover:-translate-y-1">
                  <Sleeve release={r} />
                </div>
                <p className="mt-3 text-sm font-semibold uppercase tracking-wide group-hover:text-primary">{r.title}</p>
                <p className="text-xs text-muted-foreground">
                  {r.featuring ? `feat. ${r.featuring}` : r.type}
                  {r.release_date ? ` · ${r.release_date.slice(0, 4)}` : ""}
                </p>
              </Link>
            ))}
          </div>
          <Link
            to="/music"
            className="eyebrow mt-12 inline-flex items-center gap-2 text-primary hover:text-amber"
          >
            {t("explore_music")} <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* D — LIVE / TOUR */}
      <section className="stage-glow film-grain relative border-b border-border px-4 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-[1600px]">
          <SectionHeading
            eyebrow="Live"
            tone="amber"
            title={"Sedition\nLive"}
            sub={
              lang === "fr"
                ? "De Montréal à La Havane et au-delà."
                : lang === "es"
                  ? "De Montreal a La Habana y más allá."
                  : "From Montréal to Havana and beyond."
            }
          />

          <div className="mt-12">
            {upcomingEvents.length === 0 ? (
              <div className="flex flex-col items-start gap-6 border border-dashed border-border p-8 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xl text-muted-foreground">
                  {lang === "fr"
                    ? "Aucune date n'est confirmée publiquement pour le moment. Les prochaines annonces seront publiées ici en premier."
                    : lang === "es"
                      ? "No hay fechas confirmadas públicamente por ahora. Los próximos anuncios se publicarán aquí primero."
                      : "No dates are publicly confirmed right now. Next announcements land here first."}
                </p>
                <Link
                  to="/tour"
                  className="eyebrow inline-flex shrink-0 items-center gap-2 bg-amber px-6 py-4 text-amber-foreground"
                >
                  <Bell className="size-4" /> {t("notify_me")}
                </Link>
              </div>
            ) : null}

            <h3 className="eyebrow mt-14 text-muted-foreground">
              {lang === "fr" ? "Archives" : lang === "es" ? "Archivo" : "Tour archive"}
            </h3>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {pastEvents.map((e) => (
                <Link
                  key={e.id}
                  to="/tour/$slug"
                  params={{ slug: e.slug }}
                  className="group overflow-hidden border border-border bg-card"
                >
                  {e.poster_url && (
                    <img
                      src={e.poster_url}
                      alt={`${e.title} poster`}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  )}
                  <div className="p-5">
                    <p className="display text-2xl">{e.title}</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {e.venue} — {e.city}, {e.country}
                    </p>
                    <p className="eyebrow mt-3 text-amber">
                      {lang === "fr" ? "Archive" : lang === "es" ? "Archivo" : "Archive"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <Link to="/tour" className="eyebrow mt-12 inline-flex items-center gap-2 text-primary hover:text-amber">
            {t("all_dates")} <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* E — ON THE ROAD */}
      <section className="border-b border-border py-20 lg:py-28">
        <div className="mx-auto max-w-[1600px] px-4 lg:px-8">
          <SectionHeading eyebrow="Documentary" title={"On the\nRoad"} />
        </div>
        <div className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 lg:px-8">
          {roadEntries.map((r) => (
            <figure key={r.id} className="w-[80vw] shrink-0 snap-start sm:w-[46vw] lg:w-[32vw]">
              {r.image_url && (
                <img
                  src={r.image_url}
                  alt={`${r.city}, ${r.country}`}
                  loading="lazy"
                  className="aspect-[4/5] w-full border border-border object-cover"
                />
              )}
              <figcaption className="mt-3">
                <p className="display text-xl">
                  {r.city} <span className="text-muted-foreground">/ {r.country}</span>
                </p>
                <p className="text-sm text-muted-foreground">{tr(r.label)}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* F — WATCH */}
      <section className="border-b border-border px-4 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-[1600px]">
          <SectionHeading eyebrow="Video" title="Watch" />
          <div className="mt-12">
            {videos.length === 0 ? (
              <div className="relative flex aspect-video w-full items-end overflow-hidden border border-border">
                <img
                  src={media.nightlife}
                  alt="Sedition and collaborators during a show night in Cuba"
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover opacity-60"
                />
                <div className="absolute inset-0 scrim" aria-hidden />
                <div className="relative p-6 lg:p-10">
                  <p className="eyebrow text-amber">{t("coming_soon")}</p>
                  <p className="display mt-3 text-[clamp(1.75rem,5vw,4rem)]">
                    {lang === "fr" ? "Vidéos officielles" : lang === "es" ? "Vídeos oficiales" : "Official videos"}
                  </p>
                  <p className="mt-3 max-w-lg text-sm text-muted-foreground">
                    {lang === "fr"
                      ? "Les vidéos officielles seront ajoutées depuis l'administration (YouTube, Vimeo ou fichier)."
                      : lang === "es"
                        ? "Los vídeos oficiales se añadirán desde el panel (YouTube, Vimeo o archivo)."
                        : "Official videos will be added from the admin (YouTube, Vimeo or upload)."}
                  </p>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* G — MERCH DROP */}
      <section className="border-b border-border px-4 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-[1600px]">
          <SectionHeading eyebrow="Merch" title={"Sedition\nDrop"} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {shopCategories.map((c, i) => (
              <Link
                key={c.id}
                to="/shop"
                className={`group relative flex min-h-44 flex-col justify-between border border-border bg-card p-6 transition-colors hover:border-primary ${
                  i === 0 ? "sm:col-span-2 sm:min-h-64" : ""
                } ${i === 4 ? "lg:col-span-2" : ""}`}
              >
                <span className="eyebrow text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="display block text-3xl group-hover:text-primary">{tr(c.label)}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{tr(c.note)}</span>
                </span>
              </Link>
            ))}
          </div>
          <Link to="/shop" className="eyebrow mt-12 inline-flex items-center gap-2 text-primary hover:text-amber">
            {t("shop_drop")} <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* H — IMPACT */}
      <section className="stage-glow film-grain border-b border-border px-4 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-[1600px]">
          <SectionHeading eyebrow="Sedition gives back" title={"Music.\nPeople.\nCuba."} tone="amber" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {impactCampaigns.map((c) => (
              <Link
                key={c.id}
                to="/impact/$slug"
                params={{ slug: c.slug }}
                className="group overflow-hidden border border-border bg-card"
              >
                {c.image_url && (
                  <img
                    src={c.image_url}
                    alt={tr(c.title)}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                )}
                <div className="p-6">
                  <p className="display text-2xl group-hover:text-primary">{tr(c.title)}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{tr(c.summary)}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/donate" className="eyebrow bg-cuban px-7 py-4 text-cuban-foreground hover:bg-amber hover:text-amber-foreground">
              {t("donate")}
            </Link>
            <Link to="/impact" className="eyebrow border border-border px-7 py-4 hover:border-primary hover:text-primary">
              {t("see_impact")}
            </Link>
            <Link to="/contact" className="eyebrow border border-border px-7 py-4 hover:border-primary hover:text-primary">
              {t("volunteer")}
            </Link>
          </div>
        </div>
      </section>

      {/* I — STORY */}
      <section className="border-b border-border px-4 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow="Story" title={"Between\nQuébec\nand Cuba"} />
            <div className="mt-10 space-y-6">
              {storyChapters.map((c) => (
                <div key={c.id} className="border-l border-border pl-5">
                  <p className="display text-xl text-amber">{tr(c.title)}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{tr(c.body)}</p>
                </div>
              ))}
            </div>
            <Link to="/story" className="eyebrow mt-10 inline-flex items-center gap-2 text-primary hover:text-amber">
              {t("the_story")} <ArrowRight className="size-4" />
            </Link>
          </div>
          <img
            src={media.heroCar}
            alt="Sedition in a Cuban street"
            loading="lazy"
            className="aspect-[4/5] w-full border border-border object-cover"
          />
        </div>
      </section>

      {/* J — MEMBERSHIP */}
      <section className="border-b border-border px-4 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-[1600px]">
          <SectionHeading eyebrow="Sedition Crew" title="Go backstage." />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className={`flex flex-col border p-8 ${
                  tier.highlight ? "border-primary bg-card shadow-[var(--shadow-stage)]" : "border-border bg-card"
                }`}
              >
                <p className="display text-3xl">{tier.name}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {tier.price === 0
                    ? lang === "fr"
                      ? "Gratuit"
                      : lang === "es"
                        ? "Gratis"
                        : "Free"
                    : lang === "fr"
                      ? "Tarif à confirmer"
                      : lang === "es"
                        ? "Precio por confirmar"
                        : "Pricing to be confirmed"}
                </p>
                <ul className="mt-6 flex-1 space-y-2 text-sm">
                  {tier.benefits.map((b) => (
                    <li key={b.en} className="flex gap-2 text-foreground/85">
                      <span aria-hidden className="text-primary">
                        —
                      </span>
                      {tr(b)}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/membership"
                  className={`eyebrow mt-8 px-6 py-4 text-center ${
                    tier.highlight
                      ? "bg-primary text-primary-foreground hover:bg-amber"
                      : "border border-border hover:border-primary hover:text-primary"
                  }`}
                >
                  {t("join_crew")}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* K — JOURNAL */}
      <section className="border-b border-border px-4 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-[1600px]">
          <SectionHeading eyebrow="Journal" title="From the road" />
          <div className="mt-10 border border-dashed border-border p-8">
            <p className="text-sm text-muted-foreground">
              {lang === "fr"
                ? "Les récits de tournée seront publiés depuis l'administration."
                : lang === "es"
                  ? "Las crónicas de gira se publicarán desde el panel."
                  : "Tour stories will be published from the admin."}
            </p>
            <Link to="/journal" className="eyebrow mt-5 inline-flex items-center gap-2 text-primary">
              {t("nav_journal")} <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* L — NEWSLETTER */}
      <Newsletter />
    </div>
  );
}

function Newsletter() {
  const { t, lang } = useLang();
  const [done, setDone] = useState(false);

  return (
    <section className="stage-glow film-grain px-4 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1600px]">
        <h2 className="display text-[clamp(2.5rem,9vw,7.5rem)]">
          Stay close.
          <br />
          <span className="text-primary">New music.</span>
          <br />
          New shows.
          <br />
          <span className="text-amber">Noise from the road.</span>
        </h2>

        <form
          className="mt-12 grid max-w-3xl gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="eyebrow text-muted-foreground">{t("email")}</span>
              <input
                type="email"
                required
                className="mt-2 w-full border border-input bg-transparent px-4 py-3 text-sm outline-none focus:border-primary"
              />
            </label>
            <label className="block">
              <span className="eyebrow text-muted-foreground">{t("mobile")}</span>
              <input
                type="tel"
                className="mt-2 w-full border border-input bg-transparent px-4 py-3 text-sm outline-none focus:border-primary"
              />
            </label>
            <label className="block">
              <span className="eyebrow text-muted-foreground">{t("country")}</span>
              <input
                type="text"
                className="mt-2 w-full border border-input bg-transparent px-4 py-3 text-sm outline-none focus:border-primary"
              />
            </label>
            <label className="block">
              <span className="eyebrow text-muted-foreground">Langue / Language</span>
              <input
                readOnly
                value={lang.toUpperCase()}
                className="mt-2 w-full border border-input bg-transparent px-4 py-3 text-sm text-muted-foreground"
              />
            </label>
          </div>
          <label className="flex items-start gap-3 text-sm text-muted-foreground">
            <input type="checkbox" required className="mt-1 size-4 accent-[oklch(0.82_0.145_195)]" />
            {t("consent_email")}
          </label>
          <label className="flex items-start gap-3 text-sm text-muted-foreground">
            <input type="checkbox" className="mt-1 size-4 accent-[oklch(0.82_0.145_195)]" />
            {t("consent_sms")}
          </label>
          <div className="flex items-center gap-4">
            <button type="submit" className="eyebrow bg-primary px-8 py-4 text-primary-foreground hover:bg-amber">
              {t("join_list")}
            </button>
            {done && (
              <p role="status" className="text-sm text-amber">
                {lang === "fr"
                  ? "Inscription enregistrée localement — la connexion courriel sera activée à l'étape suivante."
                  : lang === "es"
                    ? "Registro guardado localmente — el envío de correo se activará en el siguiente paso."
                    : "Saved locally — email delivery is enabled in the next step."}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
