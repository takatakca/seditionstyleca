import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/music/$slug")({
  head: () => ({
    meta: [
      { title: "Music / Slug — SEDITION MUSIC" },
      { name: "description", content: "Music / Slug — official SEDITION MUSIC platform, between Québec and Cuba." },
      { property: "og:title", content: "Music / Slug — SEDITION MUSIC" },
      { property: "og:description", content: "Music / Slug — official SEDITION MUSIC platform, between Québec and Cuba." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Music / Slug" />;
}
