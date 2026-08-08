import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — SEDITION MUSIC" },
      { name: "description", content: "Contact — official SEDITION MUSIC platform, between Québec and Cuba." },
      { property: "og:title", content: "Contact — SEDITION MUSIC" },
      { property: "og:description", content: "Contact — official SEDITION MUSIC platform, between Québec and Cuba." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Contact" />;
}
