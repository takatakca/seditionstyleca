import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { releases } from "@/lib/content";
import { Sleeve } from "@/components/site/Listen";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/music/")({
  head: () => ({
    meta: [
      { title: "Music — SEDITION MUSIC catalogue" },
      {
        name: "description",
        content:
          "The official SEDITION MUSIC catalogue: Muevelo, Fiesta, Maria, Ma belle menteuse, C est ma vie, Ma Señorita.",
      },
      { property: "og:title", content: "Music — SEDITION MUSIC catalogue" },
      { property: "og:description", content: "Every official SEDITION release in one place." },
      { property: "og:type", content: "music.album" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MusicPage,
});

const tabs = ["all", "singles", "albums", "features"] as const;

function MusicPage() {
  const { tr } = useLang();
  const [tab, setTab] = useState<(typeof tabs)[number]>("all");

  const list = releases.filter((r) => {
    if (tab === "all") return true;
    if (tab === "singles") return r.type === "single";
    if (tab === "albums") return r.type === "album";
    return r.featuring !== null;
  });

  return (
    <div>
      <header className="stage-glow film-grain border-b border-border px-4 pb-14 pt-32 lg:px-8 lg:pb-20 lg:pt-44">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow text-primary">Catalogue</p>
          <h1 className="display mt-4 text-[clamp(3rem,13vw,11rem)]">The Music</h1>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-12 lg:px-8 lg:py-16">
        <div className="flex flex-wrap gap-2 border-b border-border pb-4">
          {tabs.map((tb) => (
            <button
              key={tb}
              type="button"
              onClick={() => setTab(tb)}
              aria-pressed={tab === tb}
              className={`eyebrow px-4 py-2 ${tab === tb ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground hover:text-foreground"}`}
            >
              {tb}
            </button>
          ))}
          <Link
            to="/videos"
            className="eyebrow border border-border px-4 py-2 text-muted-foreground hover:text-foreground"
          >
            videos
          </Link>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((r) => (
            <Link key={r.id} to="/music/$slug" params={{ slug: r.slug }} className="group">
              <div className="transition-transform duration-500 group-hover:-translate-y-1">
                <Sleeve release={r} />
              </div>
              <h2 className="display mt-4 text-3xl group-hover:text-primary">{r.title}</h2>
              <p className="text-sm text-muted-foreground">
                {r.featuring ? `feat. ${r.featuring}` : r.genre}
                {r.release_date ? ` · ${r.release_date}` : ""}
              </p>
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{tr(r.description)}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
