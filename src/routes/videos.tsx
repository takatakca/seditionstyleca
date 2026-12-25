import { createFileRoute, Link } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { videos, YOUTUBE_URL } from "@/lib/content";
import { VideoTile, useVideoViewer } from "@/components/site/VideoArchive";
import { Kinetic } from "@/components/site/Kinetic";
import { Reveal } from "@/components/site/Motion";

export const Route = createFileRoute("/videos")({
  head: () => ({
    meta: [
      { title: "Watch SEDITION — videos, live and backstage" },
      {
        name: "description",
        content:
          "The SEDITION MUSIC video archive: official music videos from Muevelo to Ma Belle Menteuse, between Québec and Cuba.",
      },
      { property: "og:title", content: "Watch SEDITION — video archive" },
      {
        property: "og:description",
        content: "Official SEDITION MUSIC videos, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VideosPage,
});

function VideosPage() {
  const list = videos.filter((v) => v.youtube_id);
  const { open, viewer } = useVideoViewer(list);
  const [featured, ...rest] = list;

  return (
    <div className="px-4 pb-24 pt-32 lg:px-8 lg:pt-44">
      <div className="mx-auto max-w-[1600px]">
        <p className="eyebrow text-primary">Video — {String(list.length).padStart(2, "0")}</p>
        <Kinetic
          as="h1"
          text={["Watch", "Sedition"]}
          className="display mt-4 text-[clamp(3.5rem,15vw,13rem)] leading-[0.82]"
        />

        {featured && (
          <Reveal className="mt-14">
            <VideoTile video={featured} onOpen={() => open(featured)} />
          </Reveal>
        )}

        <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {rest.map((v, i) => (
            <Reveal
              key={v.id}
              className={i % 3 === 2 ? "md:col-span-2 md:w-3/4 md:justify-self-end" : ""}
            >
              <VideoTile video={v} onOpen={() => open(v)} />
              <p className="display mt-4 text-2xl">{v.title}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 flex flex-wrap items-center gap-8 border-t border-border pt-10">
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noreferrer"
            className="eyebrow inline-flex items-center gap-3 bg-primary px-7 py-4 text-primary-foreground hover:bg-amber hover:text-amber-foreground"
          >
            <Play className="size-4" /> YouTube ↗
          </a>
          <Link to="/music" className="display text-3xl text-primary hover:text-amber">
            The music →
          </Link>
        </div>
      </div>
      {viewer}
    </div>
  );
}
