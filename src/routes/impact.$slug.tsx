import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { impactCampaigns, journalPosts } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { Reveal, ChapterRule } from "@/components/site/Motion";

export const Route = createFileRoute("/impact/$slug")({
  loader: ({ params }) => {
    const project = impactCampaigns.find((c) => c.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Unavailable — SEDITION Impact" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = loaderData.project.title.en;
    return {
      meta: [
        { title: `${title} — SEDITION Impact in Cuba` },
        { name: "description", content: loaderData.project.summary.en },
        { property: "og:title", content: `${title} — SEDITION Impact in Cuba` },
        { property: "og:description", content: loaderData.project.summary.en },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: ProjectPage,
});

function ProjectNotFound() {
  return (
    <div className="mx-auto flex min-h-[70svh] max-w-[1600px] flex-col justify-center px-4 py-32 lg:px-8">
      <p className="display text-[clamp(2.5rem,10vw,8rem)] leading-[0.85]">Not found.</p>
      <Link to="/impact" className="eyebrow mt-8 text-primary underline underline-offset-4">
        ← Impact
      </Link>
    </div>
  );
}

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const { tr, lang } = useLang();
  const stories = journalPosts.filter((p) => p.slug.includes(project.slug));

  return (
    <div>
      <header className="relative min-h-[85svh] overflow-hidden">
        {project.image_url && (
          <>
            <img
              src={project.image_url}
              alt={tr(project.title)}
              className="absolute inset-0 size-full scale-105 object-cover animate-drift"
              fetchPriority="high"
            />
            <div className="absolute inset-0 scrim" aria-hidden />
          </>
        )}
        <div className="relative mx-auto flex min-h-[85svh] max-w-[1600px] flex-col justify-end px-4 pb-14 lg:px-8 lg:pb-20">
          <p className="eyebrow text-amber">Cuba</p>
          <h1 className="display mt-3 text-[clamp(2.75rem,11vw,10rem)] leading-[0.82]">
            {tr(project.title)}
          </h1>
          <p className="eyebrow mt-6 text-foreground/70">
            {project.status === "active"
              ? lang === "fr"
                ? "En cours"
                : lang === "es"
                  ? "En curso"
                  : "Active"
              : lang === "fr"
                ? "En préparation"
                : lang === "es"
                  ? "En preparación"
                  : "In preparation"}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-16 lg:px-8 lg:py-24">
        <section>
          <ChapterRule
            index="01"
            label={lang === "fr" ? "Le projet" : lang === "es" ? "El proyecto" : "The project"}
          />
          <Reveal className="mt-8 max-w-3xl">
            <p className="display text-[clamp(1.5rem,4vw,3rem)] leading-[1.05]">
              {tr(project.summary)}
            </p>
            <p className="mt-6 text-sm text-muted-foreground">
              {lang === "fr"
                ? "Le récit complet, les mises à jour et la galerie seront ajoutés depuis l'administration. Aucune donnée (montants, bénéficiaires, partenaires) n'est affichée avant vérification."
                : lang === "es"
                  ? "El relato completo, las actualizaciones y la galería se añadirán desde el panel. No se muestra ningún dato (montos, beneficiarios, socios) sin verificar."
                  : "The full story, updates and gallery are added from the admin. No figures (amounts, beneficiaries, partners) are shown before verification."}
            </p>
          </Reveal>
        </section>

        {stories.length > 0 && (
          <section className="mt-20">
            <ChapterRule
              index="02"
              label={lang === "fr" ? "Récits liés" : lang === "es" ? "Relatos" : "Related stories"}
            />
            <ul className="mt-8 grid gap-8 sm:grid-cols-3">
              {stories.map((s) => (
                <li key={s.id}>
                  <Link
                    to="/journal/$slug"
                    params={{ slug: s.slug }}
                    className="display text-2xl hover:text-primary"
                  >
                    {tr(s.title)} →
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-20 flex flex-wrap gap-x-8 gap-y-4 border-t border-border pt-10">
          <Link to="/donate" className="eyebrow bg-cuban px-7 py-4 text-cuban-foreground">
            {lang === "fr"
              ? "Soutenir ce projet"
              : lang === "es"
                ? "Apoyar este proyecto"
                : "Support this project"}
          </Link>
          <Link
            to="/impact"
            className="eyebrow self-center text-muted-foreground hover:text-primary"
          >
            ← Impact
          </Link>
        </div>
      </div>
    </div>
  );
}
