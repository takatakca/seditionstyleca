import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — SEDITION MUSIC" },
      {
        name: "description",
        content: "Login — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:title", content: "Login — SEDITION MUSIC" },
      {
        property: "og:description",
        content: "Login — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Login" />;
}
