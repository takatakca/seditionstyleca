import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/admin/tour")({
  head: () => ({
    meta: [
      { title: "Admin / Tour — SEDITION MUSIC" },
      {
        name: "description",
        content: "Admin / Tour — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:title", content: "Admin / Tour — SEDITION MUSIC" },
      {
        property: "og:description",
        content: "Admin / Tour — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Admin / Tour" />;
}
