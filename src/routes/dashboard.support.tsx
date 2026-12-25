import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/dashboard/support")({
  head: () => ({
    meta: [
      { title: "Dashboard / Support — SEDITION MUSIC" },
      {
        name: "description",
        content: "Dashboard / Support — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:title", content: "Dashboard / Support — SEDITION MUSIC" },
      {
        property: "og:description",
        content: "Dashboard / Support — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Dashboard / Support" />;
}
