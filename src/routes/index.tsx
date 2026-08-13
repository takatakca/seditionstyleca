import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Play, Volume2 } from "lucide-react";
import { useLang, type Localized } from "@/lib/i18n";
import { Sleeve, Disc, ListenButton } from "@/components/site/Listen";
import { Reveal, Tilt, DragStrip, ChapterRule } from "@/components/site/Motion";
import { Kinetic, ScrollShift } from "@/components/site/Kinetic";
import { YouTubeStage } from "@/components/site/YouTubeStage";
import { VideoTile, useVideoViewer } from "@/components/site/VideoArchive";
import {
  featuredRelease,
  releases,
  releaseBySlug,
  upcomingEvents,
  pastEvents,
  roadEntries,
  shopCategories,
  impactCampaigns,
  storyChapters,
  tiers,
  videos,
  featuredVideo,
  youtubeWatch,
  journalPosts,
  media,
  YOUTUBE_URL,
  INSTAGRAM_URL,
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
          sameAs: [YOUTUBE_URL, INSTAGRAM_URL],
        }),
      },
    ],
  }),
  component: Home,
});

const copy = {
  borders: { fr: "La musique sans frontières.", en: "Music without borders.", es: "Música sin fronteras." },
  latest: { fr: "Dernière sortie", en: "Latest", es: "Último" },
  nowPlaying: { fr: "En lecture", en: "Now playing", es: "Sonando ahora" },
  clip: { fr: "Clip officiel", en: "Official video", es: "Videoclip oficial" },
  listenEverywhere: { fr: "Écouter partout", en: "Listen everywhere", es: "Escuchar en todas partes" },
  archiveLabel: { fr: "Archive vidéo officielle", en: "Official video archive", es: "Archivo oficial de vídeo" },
  physical: {
    fr: "Sortie physique et numérique. Les plateformes apparaissent dès qu'elles sont confirmées.",
    en: "Physical and digital release. Platforms appear as soon as they are confirmed.",
    es: "Lanzamiento físico y digital. Las plataformas aparecen en cuanto se confirman.",
  },
  catalogue: { fr: "Catalogue", en: "Catalogue", es: "Catálogo" },
  noDates: {
    fr: "Aucune date confirmée publiquement. Les prochaines annonces atterrissent ici en premier.",
    en: "No dates publicly confirmed. Next announcements land here first.",
    es: "No hay fechas confirmadas. Los próximos anuncios llegan aquí primero.",
  },
  archive: { fr: "Archives de tournée", en: "Tour archive", es: "Archivo de gira" },
  watchNote: {
    fr: "Les vidéos officielles arrivent. En attendant, la chaîne est en ligne.",
    en: "Official videos are coming. The channel is live in the meantime.",
    es: "Los vídeos oficiales llegan pronto. Mientras tanto, el canal está en línea.",
  },
  watchYt: { fr: "Voir sur YouTube", en: "Watch on YouTube", es: "Ver en YouTube" },
  dropNote: {
    fr: "Aucun produit, prix ou stock n'est inventé. Le drop s'ouvre dès la mise en ligne.",
    en: "No product, price or stock is invented. The drop opens as items go live.",
    es: "No se inventa ningún producto, precio ni stock. El drop abre al publicarse.",
  },
  cubaLead: {
    fr: "Pas une campagne. Une partie de l'histoire : les quartiers, les familles, les musiciens avec qui nous jouons.",
    en: "Not a campaign. Part of the story: the neighbourhoods, the families, the musicians we play with.",
    es: "No es una campaña. Es parte de la historia: los barrios, las familias, los músicos con quienes tocamos.",
  },
  crewLead: {
    fr: "Trois niveaux d'accès. Les tarifs sont confirmés avant l'ouverture des adhésions.",
    en: "Three levels of access. Pricing is confirmed before memberships open.",
    es: "Tres niveles de acceso. Los precios se confirman antes de abrir las membresías.",
  },
  journalNote: {
    fr: "Les récits de tournée seront publiés ici.",
    en: "Tour stories will be published here.",
    es: "Las crónicas de gira se publicarán aquí.",
  },
  free: { fr: "Gratuit", en: "Free", es: "Gratis" },
  tbc: { fr: "Tarif à confirmer", en: "Pricing to be confirmed", es: "Precio por confirmar" },
  soundOff: { fr: "Aucune bande-son", en: "No soundtrack yet", es: "Sin banda sonora" },
} satisfies Record<string, Localized>;

function Home() {
  const { t, tr } = useLang();

  return (
    <div className="overflow-x-clip">
      <Hero />
      <Marquee />
      <LatestRelease />
      <MusicChapter />
      <LiveChapter />
      <RoadChapter />
      <WatchChapter />
      <DropChapter />
      <CubaChapter />
      <StoryChapter />
      <CrewChapter />
      <JournalChapter />
      <Newsletter />
      {/* keeps hook usage honest for translators */}
      <span className="sr-only">{`${t("listen")} · ${tr(copy.borders)}`}</span>
    </div>
  );
}

/* ------------------------------ 01 — HERO -------------------------------- */

function Hero() {
  const { t, tr } = useLang();
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState({ x: 0, y: 0 });

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        setP({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
      }}
      onPointerLeave={() => setP({ x: 0, y: 0 })}
    >
      <img
        src={media.heroCar}
        alt="SEDITION MUSIC standing in a Cuban street in front of a blue classic Ford"
        className="absolute inset-0 size-full scale-[1.08] object-cover object-[58%_38%] transition-transform duration-[1200ms] ease-out will-change-transform"
        style={{ transform: `scale(1.08) translate3d(${p.x * -18}px, ${p.y * -12}px, 0)` }}
        fetchPriority="high"
      />
      <div className="absolute inset-0 scrim" aria-hidden />

      {/* QUÉBEC × CUBA, vertical on desktop */}
      <p className="eyebrow absolute top-28 left-4 text-foreground/70 lg:top-1/2 lg:left-8 lg:-translate-y-1/2 lg:[writing-mode:vertical-rl]">
        Québec × Cuba
      </p>

      <div
        className="relative mx-auto w-full max-w-[1600px] px-4 pb-10 lg:px-8 lg:pb-14"
        style={{ transform: `translate3d(${p.x * 10}px, ${p.y * 6}px, 0)` }}
      >
        <h1 className="display -ml-[0.04em] text-[clamp(4rem,20vw,18rem)] leading-[0.8]">
          Sedition
          <span className="block pl-[8vw] text-primary">Music</span>
        </h1>
      </div>

      <div className="relative mx-auto flex w-full max-w-[1600px] flex-col gap-6 border-t border-foreground/15 px-4 py-6 sm:flex-row sm:items-end sm:justify-between lg:px-8">
        <div>
          <p className="eyebrow text-amber">{tr(copy.latest)} — {featuredRelease.title}</p>
          <p className="mt-2 max-w-xs text-sm text-foreground/75">{tr(copy.borders)}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <ListenButton
            release={featuredRelease}
            label={t("listen")}
            className="display text-3xl text-foreground transition-colors hover:text-primary sm:text-4xl"
          />
          <Link to="/videos" className="display text-3xl transition-colors hover:text-primary sm:text-4xl">
            {t("watch")}
          </Link>
          <Link to="/tour" className="display text-3xl transition-colors hover:text-primary sm:text-4xl">
            Tour
          </Link>
          {/* No homepage audio source exists — the control stays visibly disabled. */}
          <button
            type="button"
            disabled
            title={tr(copy.soundOff)}
            aria-label={tr(copy.soundOff)}
            className="inline-flex size-11 items-center justify-center border border-foreground/20 text-foreground/30"
          >
            <Volume2 className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = ["Muevelo — out now", "Québec × Cuba", "Nothing stays still", "Matanzas · Montréal", "Sedition Crew"];
  return (
    <div className="overflow-hidden border-y border-border py-2">
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="flex gap-8">
            {words.map((s) => (
              <span key={s} className="eyebrow text-muted-foreground">
                {s} <span className="text-primary">/</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------- 02 — NOW PLAYING --------------------------- */

function NowPlaying() {
  const { tr } = useLang();
  const video = featuredVideo;
  const release = video.release_slug ? releaseBySlug(video.release_slug) : undefined;
  if (!video.youtube_id) return null;

  return (
    <section className="relative border-t border-border px-4 py-14 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-[1600px]">
        <ChapterRule index="02" label={tr(copy.nowPlaying)} />

        {/* oversized title overlapping the media frame */}
        <div className="relative mt-8 lg:mt-4">
          <ScrollShift amount={40} className="relative z-10 lg:-mb-[0.16em]">
            <Kinetic
              as="h2"
              text="Muevelo"
              className="display text-[clamp(3.5rem,17vw,15rem)] leading-[0.78] text-foreground"
            />
          </ScrollShift>

          <YouTubeStage
            videoId={video.youtube_id}
            title={video.title}
            autoplay
            className="relative z-0 shadow-[var(--shadow-poster)]"
          />
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <p className="display text-[clamp(1.25rem,3.5vw,2.5rem)] leading-none">Sedition ❌ Los Embemas</p>
            <p className="eyebrow mt-2 text-muted-foreground">{tr(copy.clip)}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {release && (
              <ListenButton
                release={release}
                label={`${tr(copy.listenEverywhere)} →`}
                className="eyebrow bg-primary px-7 py-4 text-primary-foreground hover:bg-amber hover:text-amber-foreground"
              />
            )}
            <a
              href={youtubeWatch(video.youtube_id)}
              target="_blank"
              rel="noreferrer"
              className="eyebrow border-b border-foreground/30 pb-1 hover:border-primary hover:text-primary"
            >
              {tr(copy.watchYt)} ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------- 03 — LATEST RELEASE ------------------------- */

function LatestRelease() {
  const { t, tr } = useLang();
  return (
    <section className="px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1600px]">
        <ChapterRule index="03" label={tr(copy.latest)} />
        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-end">
          <div className="relative max-w-md">
            {/* physical media: sleeve with the disc sliding out */}
            <Disc className="absolute top-0 right-[-14%] w-[58%] translate-x-4 opacity-90 transition-transform duration-700 group-hover:translate-x-8" />
            <Tilt max={8} glare className="relative">
              <Sleeve release={featuredRelease} className="shadow-[var(--shadow-poster)]" />
            </Tilt>
          </div>

          <div>
            <h2 className="display -ml-[0.03em] text-[clamp(3.5rem,15vw,12rem)] leading-[0.8]">
              {featuredRelease.title}
            </h2>
            <p className="mt-3 text-lg text-amber">
              SEDITION{featuredRelease.featuring ? ` feat. ${featuredRelease.featuring}` : ""}
            </p>
            <p className="mt-6 max-w-lg text-muted-foreground">{tr(featuredRelease.description)}</p>
            <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4 border-t border-border pt-5 text-sm">
              <div>
                <dt className="eyebrow text-muted-foreground">Format</dt>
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
            <p className="mt-4 max-w-lg text-xs text-muted-foreground">{tr(copy.physical)}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <ListenButton
                release={featuredRelease}
                className="eyebrow bg-primary px-7 py-4 text-primary-foreground transition-colors hover:bg-amber hover:text-amber-foreground"
              />
              <Link
                to="/music/$slug"
                params={{ slug: featuredRelease.slug }}
                className="eyebrow border-b border-foreground/30 pb-1 hover:border-primary hover:text-primary"
              >
                {t("details")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- 04 — THE MUSIC ---------------------------- */

function MusicChapter() {
  const { t, tr } = useLang();
  // Editorial rhythm: not every record gets the same box.
  const spans = ["lg:col-span-5", "lg:col-span-3", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];

  return (
    <section className="border-t border-border px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1600px]">
        <ChapterRule index="04" label={tr(copy.catalogue)} />
        <h2 className="display mt-6 text-[clamp(3rem,12vw,10rem)] leading-[0.82]">
          The
          <span className="block pl-[12vw] text-primary">Music</span>
        </h2>

        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
          {releases.map((r, i) => (
            <Reveal key={r.id} delay={(i % 3) * 80} className={spans[i % spans.length] ?? "lg:col-span-4"}>
              <Link to="/music/$slug" params={{ slug: r.slug }} className="group block">
                <Tilt max={5}>
                  <Sleeve release={r} />
                </Tilt>
                <div className="mt-4 flex items-baseline justify-between border-t border-border pt-3">
                  <p className="display text-2xl transition-colors group-hover:text-primary">{r.title}</p>
                  <p className="eyebrow text-muted-foreground">
                    {r.release_date ? r.release_date.slice(0, 4) : r.type}
                  </p>
                </div>
                {r.featuring && <p className="mt-1 text-sm text-muted-foreground">feat. {r.featuring}</p>}
              </Link>
            </Reveal>
          ))}
        </div>

        <Link to="/music" className="display mt-14 inline-block text-3xl text-primary hover:text-amber">
          {t("explore_music")} →
        </Link>
      </div>
    </section>
  );
}

/* ---------------------------- 05 — SEDITION LIVE ------------------------- */

function EventRow({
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
      className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-6 border-b border-border py-6"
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
      <span className="eyebrow shrink-0 text-amber transition-transform group-hover:translate-x-1">{cta} →</span>

      {poster && (
        <img
          src={poster}
          alt=""
          aria-hidden
          loading="lazy"
          className="pointer-events-none absolute top-1/2 right-40 hidden h-40 -translate-y-1/2 rotate-[-3deg] object-cover opacity-0 shadow-[var(--shadow-poster)] transition-all duration-500 group-hover:rotate-0 group-hover:opacity-100 lg:block"
        />
      )}
    </Link>
  );
}

function LiveChapter() {
  const { t, tr } = useLang();
  return (
    <section className="relative border-t border-border px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1600px]">
        <ChapterRule index="05" label="Live" />
        <h2 className="display mt-6 text-[clamp(3rem,12vw,10rem)] leading-[0.82] text-amber">
          Sedition
          <span className="block">Live</span>
        </h2>

        <div className="mt-12">
          {upcomingEvents.length === 0 ? (
            <div className="flex flex-col gap-5 border-y border-border py-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-muted-foreground">{tr(copy.noDates)}</p>
              <Link to="/tour" className="eyebrow shrink-0 bg-amber px-6 py-4 text-amber-foreground">
                {t("notify_me")}
              </Link>
            </div>
          ) : (
            <div>
              {upcomingEvents.map((e) => (
                <EventRow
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

          <p className="eyebrow mt-14 text-muted-foreground">{tr(copy.archive)}</p>
          <div className="mt-2">
            {pastEvents.map((e) => (
              <EventRow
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
        </div>

        <Link to="/tour" className="display mt-12 inline-block text-3xl text-primary hover:text-amber">
          {t("all_dates")} →
        </Link>
      </div>
    </section>
  );
}

/* ---------------------------- 06 — ON THE ROAD --------------------------- */

function RoadChapter() {
  const { tr } = useLang();
  return (
    <section className="border-t border-border py-16 lg:py-24">
      <div className="mx-auto max-w-[1600px] px-4 lg:px-8">
        <ChapterRule index="06" label="Documentary" />
        <h2 className="display mt-6 text-[clamp(3rem,12vw,10rem)] leading-[0.82]">
          On
          <span className="block pl-[18vw]">the Road</span>
        </h2>
      </div>

      <DragStrip className="mt-12 cursor-grab px-4 active:cursor-grabbing lg:px-8">
        {roadEntries.map((r, i) => (
          <figure
            key={r.id}
            className={`w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[34vw] ${i % 2 === 1 ? "lg:mt-16" : ""}`}
          >
            {r.image_url && (
              <img
                src={r.image_url}
                alt={`${r.city}, ${r.country}`}
                loading="lazy"
                draggable={false}
                className="aspect-[4/5] w-full object-cover"
              />
            )}
            <figcaption className="mt-4 flex items-baseline gap-4 border-t border-border pt-3">
              <span className="eyebrow text-primary">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="display block text-2xl">{r.city}</span>
                <span className="text-sm text-muted-foreground">
                  {r.country} — {tr(r.label)}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </DragStrip>
    </section>
  );
}

/* ------------------------------- 07 — WATCH ------------------------------ */

function WatchChapter() {
  const { tr } = useLang();
  const playable = videos.filter((v) => v.youtube_id);
  const { open, viewer } = useVideoViewer(playable);
  const [feature, ...rest] = playable;

  return (
    <section className="relative border-t border-border px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1600px]">
        <ChapterRule index="07" label="Video" />

        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <Kinetic
            as="h2"
            text={["Watch", "Sedition"]}
            className="display text-[clamp(3rem,12vw,10rem)] leading-[0.8]"
            lineClassName="[&>span]:block"
          />
          <p className="eyebrow max-w-xs text-muted-foreground">{tr(copy.archiveLabel)}</p>
        </div>

        {feature ? (
          <div className="mt-10 grid gap-4 lg:grid-cols-12">
            <VideoTile video={feature} onOpen={() => open(feature)} className="lg:col-span-12" />
            {rest.slice(0, 2).map((v) => (
              <VideoTile key={v.id} video={v} onOpen={() => open(v)} className="lg:col-span-6" />
            ))}
            {rest[2] && (
              <VideoTile
                video={rest[2]}
                onOpen={() => open(rest[2]!)}
                className="lg:col-span-8"
                ratio="aspect-[16/7]"
              />
            )}
            {rest[3] && (
              <VideoTile
                video={rest[3]}
                onOpen={() => open(rest[3]!)}
                className="lg:col-span-4"
                ratio="aspect-[4/5]"
              />
            )}
            {rest.slice(4, 7).map((v) => (
              <VideoTile key={v.id} video={v} onOpen={() => open(v)} className="lg:col-span-4" />
            ))}
          </div>
        ) : (
          <p className="mt-8 max-w-md text-sm text-muted-foreground">{tr(copy.watchNote)}</p>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link
            to="/videos"
            className="eyebrow inline-flex items-center gap-3 bg-primary px-7 py-4 text-primary-foreground hover:bg-amber hover:text-amber-foreground"
          >
            <Play className="size-4" /> {tr(copy.archiveLabel)}
          </Link>
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noreferrer"
            className="eyebrow border-b border-foreground/30 pb-1 hover:border-primary"
          >
            {tr(copy.watchYt)} ↗
          </a>
        </div>
      </div>
      {viewer}
    </section>
  );
}

/* ---------------------------- 08 — SEDITION DROP ------------------------- */

function DropChapter() {
  const { t, tr } = useLang();
  return (
    <section className="border-t border-border px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1600px]">
        <ChapterRule index="08" label="Merch" />
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <h2 className="display text-[clamp(3rem,12vw,10rem)] leading-[0.82]">
            Sedition
            <span className="block">Drop</span>
          </h2>
          <p className="display text-[clamp(2rem,6vw,5rem)] leading-none text-muted-foreground/40">001</p>
        </div>

        <ul className="mt-12 divide-y divide-border border-y border-border">
          {shopCategories.map((c, i) => (
            <li key={c.id}>
              <Link to="/shop" className="group flex items-baseline justify-between gap-6 py-5">
                <span className="flex items-baseline gap-5">
                  <span className="eyebrow text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display text-[clamp(1.5rem,5vw,3rem)] transition-colors group-hover:text-primary">
                    {tr(c.label)}
                  </span>
                </span>
                <span className="hidden text-sm text-muted-foreground sm:block">{tr(c.note)}</span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-xl text-xs text-muted-foreground">{tr(copy.dropNote)}</p>
        <Link to="/shop" className="display mt-8 inline-block text-3xl text-primary hover:text-amber">
          {t("shop_drop")} →
        </Link>
      </div>
    </section>
  );
}

/* ------------------------------- 09 — CUBA ------------------------------- */

function CubaChapter() {
  const { t, tr } = useLang();
  return (
    <section className="relative border-t border-border">
      <div className="relative min-h-[80svh] overflow-hidden">
        <img
          src={media.heroCar}
          alt="Street scene in Cuba"
          loading="lazy"
          className="absolute inset-0 size-full object-cover object-[40%_50%]"
        />
        <div className="absolute inset-0 scrim" aria-hidden />
        <div className="relative mx-auto flex min-h-[80svh] max-w-[1600px] items-end px-4 py-14 lg:px-8 lg:py-20">
          <h2 className="display text-[clamp(3rem,13vw,11rem)] leading-[0.8]">
            Cuba
            <span className="block">is not</span>
            <span className="block text-cuban">a campaign.</span>
          </h2>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-14 lg:grid-cols-[1fr_1.1fr] lg:px-8 lg:py-20">
        <div>
          <ChapterRule index="09" label="Impact" />
          <p className="display mt-6 text-[clamp(1.75rem,5vw,3.5rem)] leading-[0.95] text-amber">
            It's part
            <br />
            of the story.
          </p>
        </div>
        <div>
          <p className="max-w-xl text-muted-foreground">{tr(copy.cubaLead)}</p>
          <ul className="mt-10 divide-y divide-border border-y border-border">
            {impactCampaigns.map((c, i) => (
              <li key={c.id}>
                <Link
                  to="/impact/$slug"
                  params={{ slug: c.slug }}
                  className="group flex items-center gap-5 py-4"
                >
                  <span className="eyebrow w-8 text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  {c.image_url && (
                    <img
                      src={c.image_url}
                      alt=""
                      aria-hidden
                      loading="lazy"
                      className="size-16 shrink-0 object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                    />
                  )}
                  <span className="min-w-0">
                    <span className="display block text-xl transition-colors group-hover:text-primary">
                      {tr(c.title)}
                    </span>
                    <span className="block truncate text-sm text-muted-foreground">{tr(c.summary)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link to="/donate" className="eyebrow bg-cuban px-7 py-4 text-cuban-foreground hover:bg-amber hover:text-amber-foreground">
              {t("donate")}
            </Link>
            <Link to="/impact" className="eyebrow border-b border-foreground/30 pb-1 hover:border-primary hover:text-primary">
              {t("see_impact")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- 10 — STORY ------------------------------ */

function StoryChapter() {
  const { t, tr } = useLang();
  return (
    <section className="border-t border-border px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1600px]">
        <ChapterRule index="10" label="Story" />
        <h2 className="display mt-6 text-[clamp(2.5rem,10vw,8rem)] leading-[0.85]">
          Between Québec
          <span className="block pl-[20vw] text-primary">and Cuba</span>
        </h2>
        <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-3">
          {storyChapters.map((c, i) => (
            <Reveal key={c.id} delay={i * 90}>
              <p className="display text-[clamp(2.5rem,6vw,4rem)] leading-none text-muted-foreground/30">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="display mt-3 text-2xl text-amber">{tr(c.title)}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{tr(c.body)}</p>
            </Reveal>
          ))}
        </div>
        <Link to="/story" className="display mt-12 inline-block text-3xl text-primary hover:text-amber">
          {t("the_story")} →
        </Link>
      </div>
    </section>
  );
}

/* ------------------------------- 11 — CREW ------------------------------- */

function CrewChapter() {
  const { t, tr } = useLang();
  const [active, setActive] = useState(tiers.findIndex((x) => x.highlight) || 0);

  return (
    <section className="relative border-t border-border px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1600px]">
        <ChapterRule index="11" label="Sedition Crew" />
        <div className="mt-6 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="display text-[clamp(3rem,11vw,9rem)] leading-[0.82]">
              Sedition
              <span className="block text-primary">Crew</span>
            </h2>
            <p className="display mt-6 text-[clamp(1.5rem,4vw,2.75rem)] leading-[0.95] text-amber">
              Access
              <br />
              beyond
              <br />
              the stage.
            </p>
            <p className="mt-6 max-w-sm text-sm text-muted-foreground">{tr(copy.crewLead)}</p>
          </div>

          <div className="border-t border-border">
            {tiers.map((tier, i) => {
              const open = active === i;
              return (
                <div key={tier.id} className="border-b border-border">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-expanded={open}
                    className="flex w-full items-baseline justify-between gap-6 py-6 text-left"
                  >
                    <span className="display text-[clamp(2rem,7vw,4.5rem)] leading-none">
                      <span className={open ? "text-primary" : "text-foreground/85"}>{tier.name}</span>
                    </span>
                    <span className="eyebrow text-muted-foreground">
                      {tier.interval === "free" ? tr(copy.free) : tr(copy.tbc)}
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <ul className="space-y-2 pb-6">
                        {tier.benefits.map((b) => (
                          <li key={b.en} className="flex gap-3 text-sm text-foreground/85">
                            <span aria-hidden className="text-primary">
                              —
                            </span>
                            {tr(b)}
                          </li>
                        ))}
                      </ul>
                      <Link to="/membership" className="eyebrow mb-6 inline-block bg-primary px-6 py-4 text-primary-foreground hover:bg-amber hover:text-amber-foreground">
                        {t("join_crew")}
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ 12 — JOURNAL ----------------------------- */

function JournalChapter() {
  const { t, tr } = useLang();
  return (
    <section className="border-t border-border px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1600px]">
        <ChapterRule index="12" label="Journal" />
        <h2 className="display mt-6 text-[clamp(2.5rem,10vw,8rem)] leading-[0.85]">
          From
          <span className="block pl-[14vw]">the road</span>
        </h2>

        {journalPosts.length === 0 ? (
          <p className="mt-10 max-w-xl border-t border-border pt-6 text-sm text-muted-foreground">
            {tr(copy.journalNote)}
          </p>
        ) : (
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {journalPosts.slice(0, 4).map((p) => (
              <Link key={p.id} to="/journal/$slug" params={{ slug: p.slug }} className="group block">
                {p.image_url && (
                  <img src={p.image_url} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover" />
                )}
                <p className="display mt-4 text-3xl group-hover:text-primary">{tr(p.title)}</p>
                <p className="mt-2 text-sm text-muted-foreground">{tr(p.excerpt)}</p>
              </Link>
            ))}
          </div>
        )}

        <Link to="/journal" className="display mt-10 inline-block text-3xl text-primary hover:text-amber">
          {t("nav_journal")} →
        </Link>
      </div>
    </section>
  );
}

/* ---------------------------- 13 — NEWSLETTER ---------------------------- */

function Newsletter() {
  const { t, lang } = useLang();
  const [done, setDone] = useState(false);

  return (
    <section className="film-grain border-t border-border px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1600px]">
        <ChapterRule index="13" label="Newsletter" />
        <h2 className="display mt-6 text-[clamp(2.5rem,10vw,8rem)] leading-[0.84]">
          Nothing
          <br />
          <span className="text-primary">stays</span>
          <br />
          still.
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
                className="mt-2 w-full border-b border-input bg-transparent py-3 text-sm outline-none focus:border-primary"
              />
            </label>
            <label className="block">
              <span className="eyebrow text-muted-foreground">{t("mobile")}</span>
              <input
                type="tel"
                className="mt-2 w-full border-b border-input bg-transparent py-3 text-sm outline-none focus:border-primary"
              />
            </label>
            <label className="block">
              <span className="eyebrow text-muted-foreground">{t("country")}</span>
              <input
                type="text"
                className="mt-2 w-full border-b border-input bg-transparent py-3 text-sm outline-none focus:border-primary"
              />
            </label>
            <label className="block">
              <span className="eyebrow text-muted-foreground">Langue / Language</span>
              <input
                readOnly
                value={lang.toUpperCase()}
                className="mt-2 w-full border-b border-input bg-transparent py-3 text-sm text-muted-foreground"
              />
            </label>
          </div>
          <label className="mt-4 flex items-start gap-3 text-sm text-muted-foreground">
            <input type="checkbox" required className="mt-1 size-4 accent-[oklch(0.82_0.145_195)]" />
            {t("consent_email")}
          </label>
          <label className="flex items-start gap-3 text-sm text-muted-foreground">
            <input type="checkbox" className="mt-1 size-4 accent-[oklch(0.82_0.145_195)]" />
            {t("consent_sms")}
          </label>
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <button type="submit" className="eyebrow bg-primary px-8 py-4 text-primary-foreground hover:bg-amber hover:text-amber-foreground">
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
