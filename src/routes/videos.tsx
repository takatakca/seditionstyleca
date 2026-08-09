import { createFileRoute, Link } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { videos, media, YOUTUBE_URL } from "@/lib/content";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/videos")({
  head: () => ({
    meta: [
      { title: "Watch SEDITION — videos, live and backstage" },
      {
        name: "description",
        content:
          "The SEDITION MUSIC video archive: official music videos, live performance, backstage and tour clips between Québec and Cuba.",
      },
      { property: "og:title", content: "Watch SEDITION — video archive" },
      {
        property: "og:description",
        content: "Official videos, live footage and tour clips from SEDITION MUSIC.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VideosPage,
});

function VideosPage() {
  const { lang } = useLang();
  const featured = videos[0];
  const rest = videos.slice(1);

  if (videos.length === 0) {
    return (
      <div>
        <section className="relative min-h-[92svh] overflow-hidden">
          <img
            src={media.nightlife}
            alt="Sedition and collaborators during a show night in Cuba"
            className="absolute inset-0 size-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 scrim" aria-hidden />
          <div className="relative mx-auto flex min-h-[92svh] max-w-[1600px] flex-col justify-end px-4 pb-14 lg:px-8 lg:pb-20">
            <h1 className="display text-[clamp(3.5rem,16vw,14rem)] leading-[0.8]">
              Watch
              <span className="block text-primary">Sedition</span>
            </h1>
            <p className="mt-6 max-w-lg text-sm text-foreground/80">
              {lang === "fr"
                ? "L'archive vidéo officielle est en préparation : clips, performances, coulisses et images de tournée. Rien n'est inventé ici."
                : lang === "es"
                  ? "El archivo oficial de vídeo está en preparación: clips, directos, backstage y gira. Aquí no se inventa nada."
                  : "The official video archive is in preparation: music videos, live, backstage and tour footage. Nothing is invented here."}
            </p>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noreferrer"
              className="eyebrow mt-8 inline-flex w-fit items-center gap-3 bg-primary px-7 py-4 text-primary-foreground hover:bg-amber hover:text-amber-foreground"
            >
              <Play className="size-4" /> Watch on YouTube
            </a>
          </div>
        </section>

        <section className="border-t border-border px-4 py-16 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-[1600px]">
            <p className="eyebrow text-muted-foreground">Archive structure</p>
            <ul className="mt-8 divide-y divide-border border-y border-border">
              {["Official music videos", "Live performance", "Backstage", "Tour clips", "Short form", "Interviews"].map(
                (s, i) => (
                  <li key={s} className="flex items-baseline gap-5 py-5">
                    <span className="eyebrow text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <span className="display text-[clamp(1.5rem,5vw,3rem)] text-foreground/70">{s}</span>
                  </li>
                ),
              )}
            </ul>
            <Link to="/music" className="display mt-10 inline-block text-3xl text-primary hover:text-amber">
              The music →
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <PageShell eyebrow="Video" title="Watch Sedition">
      <div className="space-y-16">
        {featured?.youtube_id && (
          <div className="aspect-video w-full">
            <iframe
              className="size-full"
              src={`https://www.youtube-nocookie.com/embed/${featured.youtube_id}`}
              title={featured.title}
              allow="accelerometer; clipboard-write; encrypted-media; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
        )}
        <div className="grid gap-10 md:grid-cols-2">
          {rest.map((v) => (
            <div key={v.id}>
              {v.youtube_id && (
                <div className="aspect-video w-full">
                  <iframe
                    className="size-full"
                    src={`https://www.youtube-nocookie.com/embed/${v.youtube_id}`}
                    title={v.title}
                    allow="accelerometer; clipboard-write; encrypted-media; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              )}
              <p className="display mt-4 text-2xl">{v.title}</p>
            </div>
          ))}
        </div>
        <a
          href={YOUTUBE_URL}
          target="_blank"
          rel="noreferrer"
          className="eyebrow inline-flex items-center gap-3 bg-primary px-7 py-4 text-primary-foreground"
        >
          <Play className="size-4" /> Watch on YouTube
        </a>
      </div>
    </PageShell>
  );
}
