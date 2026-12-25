import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { journalPosts } from "@/lib/content";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/journal/$slug")({
  loader: ({ params }) => {
    const post = journalPosts.find((p) => p.slug === params.slug && p.published_at !== null);
    if (!post) throw notFound();
    const index = journalPosts.indexOf(post);
    return { post, next: journalPosts[index + 1] ?? null };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Unavailable — SEDITION Journal" }, { name: "robots", content: "noindex" }],
      };
    }
    const { post } = loaderData;
    return {
      meta: [
        { title: `${post.title.en} — SEDITION Journal` },
        { name: "description", content: post.excerpt.en },
        { property: "og:title", content: `${post.title.en} — SEDITION Journal` },
        { property: "og:description", content: post.excerpt.en },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: StoryNotFound,
  component: ArticlePage,
});

function StoryNotFound() {
  return (
    <div className="mx-auto flex min-h-[70svh] max-w-[1600px] flex-col justify-center px-4 py-32 lg:px-8">
      <p className="display text-[clamp(2.25rem,10vw,8rem)] leading-[0.85]">
        From the road
        <span className="block text-amber">— coming soon.</span>
      </p>
      <Link to="/journal" className="eyebrow mt-8 text-primary underline underline-offset-4">
        ← Journal
      </Link>
    </div>
  );
}

function ArticlePage() {
  const { post, next } = Route.useLoaderData();
  const { tr, lang } = useLang();

  return (
    <article>
      <header className="relative min-h-[80svh] overflow-hidden">
        {post.image_url && (
          <>
            <img
              src={post.image_url}
              alt={tr(post.title)}
              className="absolute inset-0 size-full object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-0 scrim" aria-hidden />
          </>
        )}
        <div className="relative mx-auto flex min-h-[80svh] max-w-[1600px] flex-col justify-end px-4 pb-14 lg:px-8 lg:pb-20">
          <p className="eyebrow text-amber">{post.published_at}</p>
          <h1 className="display mt-3 max-w-5xl text-[clamp(2.5rem,10vw,9rem)] leading-[0.85]">
            {tr(post.title)}
          </h1>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-16 lg:px-8 lg:py-24">
        <div className="max-w-2xl text-lg leading-relaxed text-foreground/85">
          <p>{tr(post.excerpt)}</p>
          <p className="mt-6 text-sm text-muted-foreground">
            {lang === "fr"
              ? "Le corps complet de l'article, les photos pleine largeur et les citations seront publiés depuis l'administration."
              : lang === "es"
                ? "El cuerpo completo, las fotos a ancho total y las citas se publicarán desde el panel."
                : "The full body, full-width photographs and pull quotes are published from the admin."}
          </p>
        </div>

        <div className="mt-20 border-t border-border pt-8">
          {next ? (
            <Link to="/journal/$slug" params={{ slug: next.slug }} className="group block">
              <p className="eyebrow text-muted-foreground">
                {lang === "fr" ? "Récit suivant" : lang === "es" ? "Siguiente" : "Next story"}
              </p>
              <p className="display mt-2 text-[clamp(1.75rem,6vw,4.5rem)] leading-[0.92] group-hover:text-primary">
                {tr(next.title)} →
              </p>
            </Link>
          ) : (
            <Link to="/journal" className="eyebrow text-primary underline underline-offset-4">
              ← Journal
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
