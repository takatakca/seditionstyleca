import { createFileRoute, Link } from "@tanstack/react-router";
import { impactCampaigns, media, journalPosts } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { Reveal, ChapterRule } from "@/components/site/Motion";

export const Route = createFileRoute("/impact/")({
  head: () => ({
    meta: [
      { title: "Cuba is part of the story — SEDITION Impact" },
      {
        name: "description",
        content:
          "Documentary chapters on the community work SEDITION MUSIC carries out in Cuba: the people, the projects and how to help move them forward.",
      },
      { property: "og:title", content: "Cuba is part of the story — SEDITION Impact" },
      {
        property: "og:description",
        content: "Music travels. So does help. Community work between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ImpactPage,
});

function ImpactPage() {
  const { tr, lang } = useLang();
  const projects = impactCampaigns;

  return (
    <div>
      <header className="relative min-h-[95svh] overflow-hidden">
        <img
          src={media.heroCar}
          alt="Sedition in Cuba"
          className="absolute inset-0 size-full scale-105 object-cover animate-drift"
          fetchPriority="high"
        />
        <div className="absolute inset-0 scrim" aria-hidden />
        <div className="relative mx-auto flex min-h-[95svh] max-w-[1600px] flex-col justify-end px-4 pb-14 lg:px-8 lg:pb-20">
          <h1 className="display text-[clamp(3rem,14vw,13rem)] leading-[0.78]">
            Cuba
            <span className="block pl-[8vw]">is part</span>
            <span className="block pl-[16vw] text-primary">of the story.</span>
          </h1>
          <p className="eyebrow mt-8 text-foreground/75">
            {lang === "fr"
              ? "La musique voyage. L'aide aussi."
              : lang === "es"
                ? "La música viaja. La ayuda también."
                : "Music travels. So does help."}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-16 lg:px-8 lg:py-24">
        {/* 01 — WHY CUBA */}
        <section>
          <ChapterRule
            index="01"
            label={lang === "fr" ? "Pourquoi Cuba" : lang === "es" ? "Por qué Cuba" : "Why Cuba"}
          />
          <Reveal className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-20">
            <p className="display text-[clamp(1.75rem,5vw,3.75rem)] leading-[1.02]">
              {lang === "fr"
                ? "Ce n'est pas une campagne. C'est là où la musique est née, et où elle retourne."
                : lang === "es"
                  ? "No es una campaña. Es donde nació la música y adonde vuelve."
                  : "This is not a campaign. It is where the music was made, and where it keeps going back."}
            </p>
            <p className="self-end text-sm text-muted-foreground">
              {lang === "fr"
                ? "Le texte éditorial complet de ce chapitre sera fourni par l'artiste et modifiable depuis l'administration. Aucun récit n'est inventé ici."
                : lang === "es"
                  ? "El texto editorial completo de este capítulo lo aportará el artista y será editable desde el panel. No se inventa ningún relato."
                  : "The full editorial text for this chapter will be supplied by the artist and edited from the admin. No narrative is invented here."}
            </p>
          </Reveal>
        </section>

        {/* 02 — THE PEOPLE */}
        <section className="mt-24">
          <ChapterRule
            index="02"
            label={lang === "fr" ? "Les gens" : lang === "es" ? "La gente" : "The people"}
          />
          <Reveal className="mt-10">
            <figure>
              <img
                src={media.nightlife}
                alt="Night in Matanzas, Cuba"
                loading="lazy"
                className="h-[70svh] w-full object-cover"
              />
              <figcaption className="eyebrow mt-3 text-muted-foreground">Matanzas, Cuba</figcaption>
            </figure>
          </Reveal>
        </section>

        {/* 03 — THE PROJECTS */}
        <section className="mt-24">
          <ChapterRule
            index="03"
            label={lang === "fr" ? "Les projets" : lang === "es" ? "Los proyectos" : "The projects"}
          />
          {projects.length === 0 ? (
            <p className="mt-10 max-w-xl text-sm text-muted-foreground">
              {lang === "fr"
                ? "Projets à venir."
                : lang === "es"
                  ? "Proyectos próximamente."
                  : "Projects coming soon."}
            </p>
          ) : (
            <div className="mt-12 space-y-24">
              {projects.map((c, i) => (
                <Reveal key={c.id}>
                  <Link
                    to="/impact/$slug"
                    params={{ slug: c.slug }}
                    className={`group grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end ${
                      i % 2 === 1 ? "lg:[direction:rtl] lg:*:[direction:ltr]" : ""
                    }`}
                  >
                    {c.image_url && (
                      <img
                        src={c.image_url}
                        alt={tr(c.title)}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]"
                      />
                    )}
                    <div>
                      <p className="eyebrow text-amber">Project {String(i + 1).padStart(2, "0")}</p>
                      <p className="eyebrow mt-2 text-muted-foreground">Cuba</p>
                      <p className="display mt-4 text-[clamp(2rem,6vw,4.5rem)] leading-[0.92] group-hover:text-primary">
                        {tr(c.title)}
                      </p>
                      <p className="mt-4 max-w-md text-sm text-muted-foreground">{tr(c.summary)}</p>
                      <span className="eyebrow mt-6 inline-block text-primary">
                        {lang === "fr"
                          ? "Voir le projet"
                          : lang === "es"
                            ? "Ver el proyecto"
                            : "View project"}{" "}
                        →
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </section>

        {/* 04 — FROM THE GROUND */}
        <section className="mt-24">
          <ChapterRule
            index="04"
            label={
              lang === "fr"
                ? "Sur le terrain"
                : lang === "es"
                  ? "Desde el terreno"
                  : "From the ground"
            }
          />
          <div className="mt-10">
            {journalPosts.length === 0 ? (
              <p className="display text-[clamp(1.5rem,4vw,3rem)] leading-[1.05] text-foreground/50">
                {lang === "fr"
                  ? "Récits de terrain — bientôt."
                  : lang === "es"
                    ? "Relatos desde el terreno — pronto."
                    : "Field reports — coming soon."}
              </p>
            ) : (
              <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {journalPosts.slice(0, 3).map((p) => (
                  <li key={p.id}>
                    <Link to="/journal/$slug" params={{ slug: p.slug }} className="group block">
                      {p.image_url && (
                        <img
                          src={p.image_url}
                          alt={tr(p.title)}
                          loading="lazy"
                          className="aspect-[4/3] w-full object-cover"
                        />
                      )}
                      <p className="display mt-3 text-2xl group-hover:text-primary">
                        {tr(p.title)}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* 05 — HELP MOVE IT FORWARD */}
        <section className="mt-24">
          <ChapterRule
            index="05"
            label={
              lang === "fr"
                ? "Faire avancer"
                : lang === "es"
                  ? "Hacerlo avanzar"
                  : "Help move it forward"
            }
          />
          <div className="mt-10 flex flex-wrap items-end gap-x-10 gap-y-6">
            <p className="display text-[clamp(2.5rem,10vw,8rem)] leading-[0.85]">
              {lang === "fr" ? "Donner" : lang === "es" ? "Donar" : "Give"}
              <span className="text-primary">.</span>
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              <Link to="/donate" className="eyebrow bg-cuban px-7 py-4 text-cuban-foreground">
                {lang === "fr" ? "Faire un don" : lang === "es" ? "Donar" : "Donate"}
              </Link>
              <Link
                to="/contact"
                className="eyebrow self-center text-muted-foreground hover:text-primary"
              >
                {lang === "fr" ? "Devenir bénévole" : lang === "es" ? "Voluntariado" : "Volunteer"}{" "}
                →
              </Link>
            </div>
          </div>
          <p className="mt-10 max-w-3xl text-xs text-muted-foreground">
            {lang === "fr"
              ? "Aucun reçu fiscal n'est offert tant que l'admissibilité n'a pas été configurée et validée juridiquement. Aucun montant, objectif ou statistique n'est affiché tant qu'il n'est pas vérifié."
              : lang === "es"
                ? "No se ofrecen recibos fiscales hasta que la elegibilidad sea configurada y validada legalmente. No se muestran montos, metas ni estadísticas sin verificar."
                : "No charitable tax receipts are offered until eligibility is configured and legally validated. No amounts, goals or statistics are shown until verified."}
          </p>
        </section>
      </div>
    </div>
  );
}
