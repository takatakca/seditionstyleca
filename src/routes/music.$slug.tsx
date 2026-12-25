import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { releaseBySlug, activeLinks, videosForRelease } from "@/lib/content";
import { useVideoViewer } from "@/components/site/VideoArchive";
import { Sleeve, ListenButton } from "@/components/site/Listen";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/music/$slug")({
  loader: ({ params }) => {
    const release = releaseBySlug(params.slug);
    if (!release) throw notFound();
    return { release };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Release not found — SEDITION MUSIC" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const r = loaderData.release;
    const title = `${r.title}${r.featuring ? ` (feat. ${r.featuring})` : ""} — SEDITION MUSIC`;
    const description = r.description.en;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "music.song" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MusicRecording",
            name: r.title,
            byArtist: { "@type": "MusicGroup", name: "SEDITION MUSIC" },
            genre: r.genre,
            ...(r.release_date ? { datePublished: r.release_date } : {}),
          }),
        },
      ],
    };
  },
  component: ReleasePage,
  notFoundComponent: ReleaseNotFound,
});

function ReleaseNotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="text-center">
        <h1 className="display text-5xl">Release not found</h1>
        <Link
          to="/music"
          className="eyebrow mt-6 inline-block text-primary underline underline-offset-4"
        >
          Back to catalogue
        </Link>
      </div>
    </div>
  );
}

function ReleasePage() {
  const { release } = Route.useLoaderData();
  const { t, tr } = useLang();
  const links = activeLinks(release);
  const relVideos = videosForRelease(release.slug).filter((v) => v.youtube_id);
  const { open, viewer } = useVideoViewer(relVideos);

  return (
    <div>
      <div className="stage-glow film-grain border-b border-border px-4 pb-16 pt-32 lg:px-8 lg:pb-24 lg:pt-44">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-end">
          <Sleeve release={release} className="shadow-[var(--shadow-poster)]" />
          <div>
            <Link to="/music" className="eyebrow text-primary">
              ← {t("nav_music")}
            </Link>
            <h1 className="display mt-4 text-[clamp(3rem,12vw,10rem)]">{release.title}</h1>
            {release.featuring && (
              <p className="mt-3 text-lg text-amber">feat. {release.featuring}</p>
            )}
            <p className="mt-6 max-w-xl text-muted-foreground">{tr(release.description)}</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              {relVideos[0] && (
                <button
                  type="button"
                  onClick={() => open(relVideos[0]!)}
                  className="eyebrow border-b border-foreground/30 pb-1 hover:border-primary hover:text-primary"
                >
                  WATCH THE OFFICIAL VIDEO →
                </button>
              )}
              <ListenButton
                release={release}
                className="eyebrow bg-primary px-7 py-4 text-primary-foreground hover:bg-amber"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-16 lg:grid-cols-3 lg:px-8">
        <section>
          <h2 className="eyebrow text-muted-foreground">Credits</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between border-b border-border pb-2">
              <dt className="text-muted-foreground">Artist</dt>
              <dd>SEDITION</dd>
            </div>
            <div className="flex justify-between border-b border-border pb-2">
              <dt className="text-muted-foreground">Genre</dt>
              <dd>{release.genre}</dd>
            </div>
            <div className="flex justify-between border-b border-border pb-2">
              <dt className="text-muted-foreground">Release date</dt>
              <dd>{release.release_date ?? "—"}</dd>
            </div>
            <div className="flex justify-between border-b border-border pb-2">
              <dt className="text-muted-foreground">Label</dt>
              <dd className="text-muted-foreground">—</dd>
            </div>
          </dl>
        </section>

        <section>
          <h2 className="eyebrow text-muted-foreground">Streaming</h2>
          {links.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">{t("no_links")}</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {links.map((l) => (
                <li key={l.platform}>
                  <a
                    href={l.url}
                    className="text-sm hover:text-primary"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {l.platform}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h2 className="eyebrow text-muted-foreground">Lyrics</h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Lyrics are only published when supplied and cleared by the artist.
          </p>
        </section>
      </div>
      {viewer}
      {viewer}
    </div>
  );
}
