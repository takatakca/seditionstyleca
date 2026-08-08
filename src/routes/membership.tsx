import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Membership — SEDITION MUSIC" },
      { name: "description", content: "Membership — official SEDITION MUSIC platform, between Québec and Cuba." },
      { property: "og:title", content: "Membership — SEDITION MUSIC" },
      { property: "og:description", content: "Membership — official SEDITION MUSIC platform, between Québec and Cuba." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Membership" />;
}
