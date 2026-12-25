import { createFileRoute, Link } from "@tanstack/react-router";
import { media, releases, pastEvents } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { Reveal, ChapterRule } from "@/components/site/Motion";

export const Route = createFileRoute("/story")({
  head: () => ({
    meta: [
      { title: "Between Québec and Cuba — the SEDITION story" },
      {
        name: "description",
        content:
          "The story of SEDITION MUSIC: hip-hop written between Québec and Cuba, on the road and in the studio.",
      },
      { property: "og:title", content: "Between Québec and Cuba — the SEDITION story" },
      { property: "og:description", content: "Hip-hop written between Québec and Cuba." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StoryPage,
});

const CHAPTERS = [
  { i: "01", label: { fr: "Le début", en: "The beginning", es: "El comienzo" }, image: null },
  { i: "02", label: { fr: "Québec", en: "Québec", es: "Québec" }, image: null },
  { i: "03", label: { fr: "Cuba", en: "Cuba", es: "Cuba" }, image: media.heroCar },
  { i: "04", label: { fr: "La musique", en: "The music", es: "La música" }, image: null },
  {
    i: "05",
    label: { fr: "La route", en: "The road", es: "La carretera" },
    image: media.nightlife,
  },
  { i: "06", label: { fr: "La suite", en: "What's next", es: "Lo que viene" }, image: null },
] as const;

function StoryPage() {
  const { lang } = useLang();

  return (
    <div>
      <header className="relative min-h-[100svh] overflow-hidden">
        <img
          src={media.heroCar}
          alt="Sedition Music portrait in Cuba"
          className="absolute inset-0 size-full scale-105 object-cover animate-drift"
          fetchPriority="high"
        />
        <div className="absolute inset-0 scrim" aria-hidden />
        <div className="relative mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-end px-4 pb-14 lg:px-8 lg:pb-20">
          <h1 className="display text-[clamp(3rem,14vw,13rem)] leading-[0.78]">
            Between
            <span className="block pl-[6vw]">Québec</span>
            <span className="block pl-[12vw]">and</span>
            <span className="block pl-[18vw] text-primary">Cuba</span>
          </h1>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-16 lg:px-8 lg:py-24">
        <div className="space-y-24">
          {CHAPTERS.map((c) => (
            <section key={c.i}>
              <ChapterRule index={c.i} label={c.label[lang]} />
              <Reveal className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-20">
                <p className="display text-[clamp(1.75rem,5vw,3.5rem)] leading-[1.02] text-foreground/45">
                  {lang === "fr"
                    ? "Chapitre en attente du texte de l'artiste."
                    : lang === "es"
                      ? "Capítulo a la espera del texto del artista."
                      : "Chapter awaiting the artist's own words."}
                </p>
                <p className="self-end text-sm text-muted-foreground">
                  {lang === "fr"
                    ? "Aucune biographie n'est inventée. Cette structure éditoriale est prête à recevoir le récit réel depuis l'administration."
                    : lang === "es"
                      ? "No se inventa ninguna biografía. Esta estructura editorial está lista para recibir el relato real desde el panel."
                      : "No biography is invented. This editorial structure is ready to receive the real narrative from the admin."}
                </p>
              </Reveal>
              {c.image && (
                <Reveal className="mt-10">
                  <img
                    src={c.image}
                    alt={c.label.en}
                    loading="lazy"
                    className="h-[70svh] w-full object-cover"
                  />
                </Reveal>
              )}
            </section>
          ))}
        </div>

        {/* Cross-links: music and the road */}
        <section className="mt-28 grid gap-12 border-t border-border pt-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-muted-foreground">
              {lang === "fr" ? "La musique" : lang === "es" ? "La música" : "The music"}
            </p>
            <ul className="mt-4">
              {releases.slice(0, 4).map((r) => (
                <li key={r.id} className="border-b border-border">
                  <Link
                    to="/music/$slug"
                    params={{ slug: r.slug }}
                    className="display block py-3 text-[clamp(1.5rem,4vw,2.75rem)] leading-none hover:text-primary"
                  >
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/music"
              className="eyebrow mt-5 inline-block text-primary underline underline-offset-4"
            >
              {lang === "fr"
                ? "Tout le catalogue"
                : lang === "es"
                  ? "Todo el catálogo"
                  : "Full catalogue"}{" "}
              →
            </Link>
          </div>
          <div>
            <p className="eyebrow text-muted-foreground">
              {lang === "fr" ? "La route" : lang === "es" ? "La gira" : "The road"}
            </p>
            {pastEvents[0]?.poster_url && (
              <img
                src={pastEvents[0].poster_url}
                alt={`${pastEvents[0].title} poster`}
                loading="lazy"
                className="paper mt-4 w-full max-w-sm rotate-[-1.5deg] object-cover transition-transform duration-700 hover:rotate-0"
              />
            )}
            <Link
              to="/tour"
              className="eyebrow mt-5 inline-block text-primary underline underline-offset-4"
            >
              {lang === "fr"
                ? "Dates et archives"
                : lang === "es"
                  ? "Fechas y archivo"
                  : "Dates and archive"}{" "}
              →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
