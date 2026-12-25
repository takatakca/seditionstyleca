import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/admin/social")({
  head: () => ({
    meta: [
      { title: "Admin / Social — SEDITION MUSIC" },
      {
        name: "description",
        content: "Admin / Social — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:title", content: "Admin / Social — SEDITION MUSIC" },
      {
        property: "og:description",
        content: "Admin / Social — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Admin / Social" />;
}
