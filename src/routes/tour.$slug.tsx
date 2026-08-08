import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/tour/$slug")({
  head: () => ({
    meta: [
      { title: "Tour / Slug — SEDITION MUSIC" },
      { name: "description", content: "Tour / Slug — official SEDITION MUSIC platform, between Québec and Cuba." },
      { property: "og:title", content: "Tour / Slug — SEDITION MUSIC" },
      { property: "og:description", content: "Tour / Slug — official SEDITION MUSIC platform, between Québec and Cuba." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Tour / Slug" />;
}
