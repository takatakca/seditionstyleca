import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/admin/donations")({
  head: () => ({
    meta: [
      { title: "Admin / Donations — SEDITION MUSIC" },
      {
        name: "description",
        content: "Admin / Donations — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:title", content: "Admin / Donations — SEDITION MUSIC" },
      {
        property: "og:description",
        content: "Admin / Donations — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Admin / Donations" />;
}
