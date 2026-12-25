import { createFileRoute, Link } from "@tanstack/react-router";
import { media, releases, videos, pastEvents, INSTAGRAM_URL, YOUTUBE_URL } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { ChapterRule } from "@/components/site/Motion";

export const Route = createFileRoute("/press")({
  head: () => ({
    meta: [
      { title: "Press room — SEDITION MUSIC" },
      {
        name: "description",
        content:
          "SEDITION MUSIC press room for media, venues, promoters and partners: bio, photos, music, live and booking.",
      },
      { property: "og:title", content: "Press room — SEDITION MUSIC" },
      {
        property: "og:description",
        content: "Bio, approved photography, music, live history and booking contact.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PressPage,
});

function PressPage() {
  const { lang } = useLang();
  const pending =
    lang === "fr"
      ? "Ressource non fournie pour l'instant. Elle apparaîtra ici dès qu'elle sera téléversée."
      : lang === "es"
        ? "Recurso aún no proporcionado. Aparecerá aquí cuando se cargue."
        : "Resource not supplied yet. It appears here once uploaded.";

  return (
    <div>
      <header className="border-b border-border px-4 pt-32 pb-10 lg:px-8 lg:pt-44 lg:pb-14">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow text-amber">For media, venues and promoters</p>
          <h1 className="display mt-3 text-[clamp(3rem,13vw,11rem)] leading-[0.8]">
            Sedition
            <span className="block pl-[6vw] text-primary">Press Room</span>
          </h1>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] space-y-20 px-4 py-14 lg:px-8 lg:py-20">
        <section>
          <ChapterRule
            index="01"
            label={
              lang === "fr"
                ? "Biographie officielle"
                : lang === "es"
                  ? "Biografía oficial"
                  : "Official bio"
            }
          />
          <p className="mt-6 max-w-2xl text-sm text-muted-foreground">{pending}</p>
        </section>

        <section>
          <ChapterRule
            index="02"
            label={
              lang === "fr"
                ? "Photos de presse"
                : lang === "es"
                  ? "Fotos de prensa"
                  : "Press photos"
            }
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              {
                src: media.heroCar,
                alt: "Sedition Music portrait in Cuba",
                orientation: "Landscape",
              },
              {
                src: media.nightlife,
                alt: "Sedition Music on the road at night",
                orientation: "Landscape",
              },
              {
                src: media.posterFiesta,
                alt: "Fiesta Pa' Mi Gente poster",
                orientation: "Portrait",
              },
            ].map((p) => (
              <figure key={p.alt}>
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="eyebrow mt-2 text-muted-foreground">
                  {p.orientation}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 max-w-2xl text-xs text-muted-foreground">
            {lang === "fr"
              ? "Crédits photo et fichiers haute résolution seront ajoutés depuis l'administration."
              : lang === "es"
                ? "Créditos y archivos en alta resolución se añadirán desde el panel."
                : "Photographer credits and high-resolution downloads are added from the admin."}
          </p>
        </section>

        <section>
          <ChapterRule
            index="03"
            label={lang === "fr" ? "Musique" : lang === "es" ? "Música" : "Music"}
          />
          <ul className="mt-6 max-w-3xl">
            {releases.map((r) => (
              <li key={r.id} className="border-b border-border first:border-t">
                <Link
                  to="/music/$slug"
                  params={{ slug: r.slug }}
                  className="display block py-3 text-2xl hover:text-primary"
                >
                  {r.title}
                  {r.featuring ? ` — feat. ${r.featuring}` : ""}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <ChapterRule
            index="04"
            label={lang === "fr" ? "Vidéos" : lang === "es" ? "Vídeos" : "Videos"}
          />
          <p className="mt-6 text-sm text-muted-foreground">
            {videos.length === 0 ? (
              <>
                {lang === "fr"
                  ? "Chaîne officielle : "
                  : lang === "es"
                    ? "Canal oficial: "
                    : "Official channel: "}
                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary underline underline-offset-4"
                >
                  YouTube ↗
                </a>
              </>
            ) : (
              <Link to="/videos" className="text-primary underline underline-offset-4">
                {lang === "fr"
                  ? "Toutes les vidéos"
                  : lang === "es"
                    ? "Todos los vídeos"
                    : "All videos"}{" "}
                →
              </Link>
            )}
          </p>
        </section>

        <section>
          <ChapterRule
            index="05"
            label={lang === "fr" ? "En concert" : lang === "es" ? "En vivo" : "Live"}
          />
          <ul className="mt-6 max-w-3xl">
            {pastEvents.map((e) => (
              <li
                key={e.id}
                className="flex items-baseline justify-between gap-6 border-b border-border py-3 first:border-t"
              >
                <Link
                  to="/tour/$slug"
                  params={{ slug: e.slug }}
                  className="display text-2xl hover:text-primary"
                >
                  {e.title}
                </Link>
                <span className="eyebrow text-muted-foreground">
                  {e.city}, {e.country}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <ChapterRule
            index="06"
            label={
              lang === "fr"
                ? "Documents techniques"
                : lang === "es"
                  ? "Documentos técnicos"
                  : "Tech / documents"
            }
          />
          <ul className="mt-6 max-w-2xl">
            {[
              { fr: "Biographie courte", en: "Short biography", es: "Biografía corta" },
              { fr: "Biographie longue", en: "Long biography", es: "Biografía larga" },
              { fr: "Dossier de presse", en: "Press kit", es: "Kit de prensa" },
              { fr: "Fiche technique", en: "Technical rider", es: "Rider técnico" },
              { fr: "Plan de scène", en: "Stage plot", es: "Plano de escena" },
              { fr: "Logos", en: "Logos", es: "Logos" },
            ].map((d) => (
              <li
                key={d.en}
                className="flex items-baseline justify-between gap-6 border-b border-border py-3 first:border-t"
              >
                <span className="eyebrow">{d[lang]}</span>
                <span className="eyebrow text-muted-foreground">
                  {lang === "fr" ? "Bientôt" : lang === "es" ? "Pronto" : "Soon"}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <ChapterRule index="07" label="Contact" />
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
            <Link to="/contact" className="eyebrow bg-primary px-7 py-4 text-primary-foreground">
              {lang === "fr"
                ? "Réservations et presse"
                : lang === "es"
                  ? "Booking y prensa"
                  : "Booking & press"}
            </Link>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="eyebrow self-center text-muted-foreground hover:text-primary"
            >
              Instagram ↗
            </a>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noreferrer"
              className="eyebrow self-center text-muted-foreground hover:text-primary"
            >
              YouTube ↗
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
