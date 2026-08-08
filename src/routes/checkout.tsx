import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — SEDITION MUSIC" },
      { name: "description", content: "Checkout — official SEDITION MUSIC platform, between Québec and Cuba." },
      { property: "og:title", content: "Checkout — SEDITION MUSIC" },
      { property: "og:description", content: "Checkout — official SEDITION MUSIC platform, between Québec and Cuba." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <PageShell eyebrow="SEDITION" title="Checkout" />;
}
