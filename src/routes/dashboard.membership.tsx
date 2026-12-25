import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/dashboard/membership")({
  head: () => ({
    meta: [
      { title: "Dashboard / Membership — SEDITION MUSIC" },
      {
        name: "description",
        content:
          "Dashboard / Membership — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:title", content: "Dashboard / Membership — SEDITION MUSIC" },
      {
        property: "og:description",
        content:
          "Dashboard / Membership — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Dashboard / Membership" />;
}
