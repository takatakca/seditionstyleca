import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import { INSTAGRAM_URL, YOUTUBE_URL, globalStreaming, PLATFORM_LABEL } from "@/lib/content";

const bigLinks = [
  { to: "/music", label: { fr: "Musique", en: "Music", es: "Música" } },
  { to: "/videos", label: { fr: "Vidéos", en: "Videos", es: "Vídeos" } },
  { to: "/tour", label: { fr: "Tournée", en: "Tour", es: "Gira" } },
  { to: "/shop", label: { fr: "Boutique", en: "Shop", es: "Tienda" } },
  { to: "/impact", label: { fr: "Impact", en: "Impact", es: "Impacto" } },
  { to: "/story", label: { fr: "Histoire", en: "Story", es: "Historia" } },
  { to: "/journal", label: { fr: "Journal", en: "Journal", es: "Diario" } },
  { to: "/membership", label: { fr: "Crew", en: "Crew", es: "Crew" } },
] as const;

const smallLinks = [
  { to: "/gallery", label: { fr: "Galerie", en: "Gallery", es: "Galería" } },
  { to: "/press", label: { fr: "Presse", en: "Press", es: "Prensa" } },
  { to: "/contact", label: { fr: "Contact", en: "Contact", es: "Contacto" } },
  { to: "/account", label: { fr: "Compte", en: "Account", es: "Cuenta" } },
  { to: "/donate", label: { fr: "Faire un don", en: "Donate", es: "Donar" } },
] as const;

const legal = [
  { to: "/privacy", label: { fr: "Confidentialité", en: "Privacy", es: "Privacidad" } },
] as const;

const legalPending = [
  { fr: "Conditions", en: "Terms", es: "Términos" },
  { fr: "Livraison", en: "Shipping", es: "Envíos" },
  { fr: "Retours", en: "Returns", es: "Devoluciones" },
  { fr: "Accessibilité", en: "Accessibility", es: "Accesibilidad" },
  { fr: "Témoins", en: "Cookies", es: "Cookies" },
];

export function Footer() {
  const { tr } = useLang();
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1600px] px-4 pt-16 pb-10 lg:px-8">
        <p className="display text-[clamp(3.5rem,17vw,15rem)] leading-[0.78]">
          Sedition
          <br />
          <span className="text-primary">Music</span>
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-10 gap-y-3">
            {bigLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="display text-2xl text-foreground/85 transition-colors hover:text-primary sm:text-3xl"
              >
                {tr(l.label)}
              </Link>
            ))}
          </nav>

          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <p className="eyebrow text-muted-foreground">Follow</p>
              <ul className="mt-4 space-y-2">
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="eyebrow text-foreground/85 hover:text-primary"
                  >
                    Instagram ↗
                  </a>
                </li>
                <li>
                  <a
                    href={YOUTUBE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="eyebrow text-foreground/85 hover:text-primary"
                  >
                    YouTube ↗
                  </a>
                </li>
                {globalStreaming.map((s) => (
                  <li key={s.platform}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="eyebrow text-foreground/85 hover:text-primary"
                    >
                      {PLATFORM_LABEL[s.platform]} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow text-muted-foreground">Index</p>
              <ul className="mt-4 space-y-2">
                {smallLinks.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-foreground/75 hover:text-primary">
                      {tr(l.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-border pt-6 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legal.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-xs text-muted-foreground hover:text-primary">
                  {tr(l.label)}
                </Link>
              </li>
            ))}
            {legalPending.map((l) => (
              <li key={l.en}>
                <span className="text-xs text-muted-foreground">{tr(l)}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} SEDITION MUSIC — Québec × Cuba
          </p>
        </div>
      </div>
    </footer>
  );
}
