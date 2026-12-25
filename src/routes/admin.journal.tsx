import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/admin/journal")({
  head: () => ({
    meta: [
      { title: "Admin / Journal — SEDITION MUSIC" },
      {
        name: "description",
        content: "Admin / Journal — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:title", content: "Admin / Journal — SEDITION MUSIC" },
      {
        property: "og:description",
        content: "Admin / Journal — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Admin / Journal" />;
}
