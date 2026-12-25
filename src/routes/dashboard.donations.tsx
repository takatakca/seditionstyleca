import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/dashboard/donations")({
  head: () => ({
    meta: [
      { title: "Dashboard / Donations — SEDITION MUSIC" },
      {
        name: "description",
        content:
          "Dashboard / Donations — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:title", content: "Dashboard / Donations — SEDITION MUSIC" },
      {
        property: "og:description",
        content:
          "Dashboard / Donations — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Dashboard / Donations" />;
}
