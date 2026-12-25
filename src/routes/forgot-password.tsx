import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Forgot Password — SEDITION MUSIC" },
      {
        name: "description",
        content: "Forgot Password — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:title", content: "Forgot Password — SEDITION MUSIC" },
      {
        property: "og:description",
        content: "Forgot Password — official SEDITION MUSIC platform, between Québec and Cuba.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Forgot Password" />;
}
