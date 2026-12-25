import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/dashboard/security")({
  head: () => ({
    meta: [
      { title: "Dashboard / Security — SEDITION MUSIC" },
      {
        name: "description",
        content:
          "Dashboard / Security — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:title", content: "Dashboard / Security — SEDITION MUSIC" },
      {
        property: "og:description",
        content:
          "Dashboard / Security — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Dashboard / Security" />;
}
