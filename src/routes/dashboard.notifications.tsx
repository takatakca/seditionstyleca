import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/dashboard/notifications")({
  head: () => ({
    meta: [
      { title: "Dashboard / Notifications — SEDITION MUSIC" },
      {
        name: "description",
        content:
          "Dashboard / Notifications — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:title", content: "Dashboard / Notifications — SEDITION MUSIC" },
      {
        property: "og:description",
        content:
          "Dashboard / Notifications — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Dashboard / Notifications" />;
}
