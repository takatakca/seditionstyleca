import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/admin/promotions")({
  head: () => ({
    meta: [
      { title: "Admin / Promotions — SEDITION MUSIC" },
      {
        name: "description",
        content: "Admin / Promotions — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:title", content: "Admin / Promotions — SEDITION MUSIC" },
      {
        property: "og:description",
        content: "Admin / Promotions — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Admin / Promotions" />;
}
