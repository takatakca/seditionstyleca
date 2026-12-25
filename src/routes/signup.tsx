import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Signup — SEDITION MUSIC" },
      {
        name: "description",
        content: "Signup — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:title", content: "Signup — SEDITION MUSIC" },
      {
        property: "og:description",
        content: "Signup — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Signup" />;
}
