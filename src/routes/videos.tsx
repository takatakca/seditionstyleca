import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/videos")({
  head: () => ({
    meta: [
      { title: "Videos — SEDITION MUSIC" },
      { name: "description", content: "Videos — official SEDITION MUSIC platform, between Québec and Cuba." },
      { property: "og:title", content: "Videos — SEDITION MUSIC" },
      { property: "og:description", content: "Videos — official SEDITION MUSIC platform, between Québec and Cuba." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Videos" />;
}
