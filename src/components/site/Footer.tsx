import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import { socialLinks, globalStreaming, PLATFORM_LABEL } from "@/lib/content";

const columns = [
  {
    heading: { fr: "Musique", en: "Music", es: "Música" },
    links: [
      { to: "/music", label: { fr: "Catalogue", en: "Catalogue", es: "Catálogo" } },
      { to: "/videos", label: { fr: "Vidéos", en: "Videos", es: "Vídeos" } },
      { to: "/gallery", label: { fr: "Galerie", en: "Gallery", es: "Galería" } },
    ],
  },
  {
    heading: { fr: "Live", en: "Live", es: "Live" },
    links: [
      { to: "/tour", label: { fr: "Dates", en: "Tour dates", es: "Fechas" } },
      { to: "/membership", label: { fr: "Sedition Crew", en: "Sedition Crew", es: "Sedition Crew" } },
      { to: "/press", label: { fr: "Presse", en: "Press", es: "Prensa" } },
    ],
  },
  {
    heading: { fr: "Boutique", en: "Shop", es: "Tienda" },
    links: [
      { to: "/shop", label: { fr: "Le drop", en: "The drop", es: "El drop" } },
      { to: "/cart", label: { fr: "Panier", en: "Cart", es: "Carrito" } },
      { to: "/account", label: { fr: "Compte", en: "Account", es: "Cuenta" } },
    ],
  },
  {
    heading: { fr: "Impact", en: "Impact", es: "Impacto" },
    links: [
      { to: "/impact", label: { fr: "Projets Cuba", en: "Cuba projects", es: "Proyectos Cuba" } },
      { to: "/donate", label: { fr: "Faire un don", en: "Donate", es: "Donar" } },
      { to: "/journal", label: { fr: "Journal", en: "Journal", es: "Diario" } },
    ],
  },
  {
    heading: { fr: "Support", en: "Support", es: "Soporte" },
    links: [
      { to: "/contact", label: { fr: "Contact", en: "Contact", es: "Contacto" } },
      { to: "/story", label: { fr: "À propos", en: "About", es: "Acerca" } },
      { to: "/dashboard", label: { fr: "Tableau de bord", en: "Dashboard", es: "Panel" } },
    ],
  },
] as const;

const legal = [
  { fr: "Confidentialité", en: "Privacy", es: "Privacidad" },
  { fr: "Conditions", en: "Terms", es: "Términos" },
  { fr: "Livraison", en: "Shipping", es: "Envíos" },
  { fr: "Retours", en: "Returns", es: "Devoluciones" },
  { fr: "Conditions billetterie", en: "Ticket terms", es: "Condiciones de entradas" },
  { fr: "Accessibilité", en: "Accessibility", es: "Accesibilidad" },
  { fr: "Préférences de témoins", en: "Cookie preferences", es: "Preferencias de cookies" },
];

export function Footer() {
  const { tr } = useLang();
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1600px] px-4 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <p className="display text-[clamp(3rem,9vw,7rem)] leading-[0.8]">
              Sedition
              <br />
              <span className="text-primary">Music</span>
            </p>
            <p className="mt-6 max-w-sm text-sm text-muted-foreground">
              Québec × Cuba. Music without borders.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {columns.map((col) => (
              <nav key={col.heading.en} aria-label={col.heading.en}>
                <p className="eyebrow text-muted-foreground">{tr(col.heading)}</p>
                <ul className="mt-4 space-y-2">
                  {col.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="text-sm text-foreground/85 transition-colors hover:text-primary">
                        {tr(l.label)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {(globalStreaming.length > 0 || socialLinks.length > 0) && (
          <div className="mt-14 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-8">
            {globalStreaming.map((s) => (
              <a key={s.platform} href={s.url} className="eyebrow text-foreground/80 hover:text-primary">
                {PLATFORM_LABEL[s.platform]}
              </a>
            ))}
            {socialLinks.map((s) => (
              <a key={s.platform} href={s.url} className="eyebrow text-foreground/80 hover:text-primary">
                {s.platform}
              </a>
            ))}
          </div>
        )}

        <div className="mt-10 flex flex-col gap-6 border-t border-border pt-8 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legal.map((l) => (
              <li key={l.en}>
                <span className="text-xs text-muted-foreground">{tr(l)}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} SEDITION MUSIC</p>
        </div>
      </div>
    </footer>
  );
}
