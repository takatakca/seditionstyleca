import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/admin/members")({
  head: () => ({
    meta: [
      { title: "Admin / Members — SEDITION MUSIC" },
      {
        name: "description",
        content: "Admin / Members — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:title", content: "Admin / Members — SEDITION MUSIC" },
      {
        property: "og:description",
        content: "Admin / Members — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Admin / Members" />;
}
