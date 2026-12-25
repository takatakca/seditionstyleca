import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/dashboard/favorites")({
  head: () => ({
    meta: [
      { title: "Dashboard / Favorites — SEDITION MUSIC" },
      {
        name: "description",
        content:
          "Dashboard / Favorites — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:title", content: "Dashboard / Favorites — SEDITION MUSIC" },
      {
        property: "og:description",
        content:
          "Dashboard / Favorites — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Dashboard / Favorites" />;
}
