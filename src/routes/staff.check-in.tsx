import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/staff/check-in")({
  head: () => ({
    meta: [
      { title: "Staff / Check In — SEDITION MUSIC" },
      {
        name: "description",
        content: "Staff / Check In — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:title", content: "Staff / Check In — SEDITION MUSIC" },
      {
        property: "og:description",
        content: "Staff / Check In — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Staff / Check In" />;
}
