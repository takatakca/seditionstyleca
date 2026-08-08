import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/impact/$slug")({
  head: () => ({
    meta: [
      { title: "Impact / Slug — SEDITION MUSIC" },
      { name: "description", content: "Impact / Slug — official SEDITION MUSIC platform, between Québec and Cuba." },
      { property: "og:title", content: "Impact / Slug — SEDITION MUSIC" },
      { property: "og:description", content: "Impact / Slug — official SEDITION MUSIC platform, between Québec and Cuba." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Impact / Slug" />;
}
