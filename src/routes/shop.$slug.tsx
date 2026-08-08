import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/shop/$slug")({
  head: () => ({
    meta: [
      { title: "Shop / Slug — SEDITION MUSIC" },
      { name: "description", content: "Shop / Slug — official SEDITION MUSIC platform, between Québec and Cuba." },
      { property: "og:title", content: "Shop / Slug — SEDITION MUSIC" },
      { property: "og:description", content: "Shop / Slug — official SEDITION MUSIC platform, between Québec and Cuba." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Shop / Slug" />;
}
