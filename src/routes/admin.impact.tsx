import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/admin/impact")({
  head: () => ({
    meta: [
      { title: "Admin / Impact — SEDITION MUSIC" },
      {
        name: "description",
        content: "Admin / Impact — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:title", content: "Admin / Impact — SEDITION MUSIC" },
      {
        property: "og:description",
        content: "Admin / Impact — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Admin / Impact" />;
}
