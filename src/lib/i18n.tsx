import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export const LANGS = ["fr", "en", "es"] as const;
export type Lang = (typeof LANGS)[number];

export type Localized = { fr: string; en: string; es: string };

const STORAGE_KEY = "sedition.lang";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: keyof typeof dict) => string;
  tr: (value: Localized | undefined) => string;
};

const LangContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && (LANGS as readonly string[]).includes(stored)) {
      setLangState(stored as Lang);
      document.documentElement.lang = stored;
      return;
    }
    // No saved preference: detect the visitor's browser language
    // (fr / en / es). French stays the default when nothing matches.
    // Detection alone is never persisted — only an explicit choice is.
    const candidates = [navigator.language, ...(navigator.languages ?? [])];
    for (const candidate of candidates) {
      const primary = candidate?.toLowerCase().split("-")[0];
      if (primary && (LANGS as readonly string[]).includes(primary)) {
        setLangState(primary as Lang);
        document.documentElement.lang = primary;
        return;
      }
    }
    document.documentElement.lang = "fr";
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
    document.documentElement.lang = l;
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t: (key) => dict[key][lang],
      tr: (v) => (v ? v[lang] : ""),
    }),
    [lang, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}

export const dict = {
  nav_music: { fr: "Musique", en: "Music", es: "Música" },
  nav_videos: { fr: "Vidéos", en: "Videos", es: "Vídeos" },
  nav_tour: { fr: "Tournée", en: "Tour", es: "Gira" },
  nav_shop: { fr: "Boutique", en: "Shop", es: "Tienda" },
  nav_impact: { fr: "Impact", en: "Impact", es: "Impacto" },
  nav_story: { fr: "Histoire", en: "Story", es: "Historia" },
  nav_gallery: { fr: "Galerie", en: "Gallery", es: "Galería" },
  nav_journal: { fr: "Journal", en: "Journal", es: "Diario" },
  nav_membership: { fr: "Membriété", en: "Membership", es: "Membresía" },
  nav_account: { fr: "Compte", en: "Account", es: "Cuenta" },
  nav_contact: { fr: "Contact", en: "Contact", es: "Contacto" },
  nav_about: { fr: "À propos", en: "About", es: "Acerca" },
  search: { fr: "Rechercher", en: "Search", es: "Buscar" },
  cart: { fr: "Panier", en: "Cart", es: "Carrito" },
  tickets: { fr: "Billets", en: "Get tickets", es: "Entradas" },
  listen: { fr: "Écouter", en: "Listen", es: "Escuchar" },
  listen_now: { fr: "Écouter maintenant", en: "Listen now", es: "Escuchar ahora" },
  watch: { fr: "Regarder", en: "Watch", es: "Ver" },
  new_release: { fr: "Nouveauté", en: "New release", es: "Novedad" },
  listen_on: { fr: "Écouter sur", en: "Listen on", es: "Escuchar en" },
  no_links: {
    fr: "Aucune plateforme n'est encore configurée pour cette sortie.",
    en: "No streaming platform is configured for this release yet.",
    es: "Todavía no hay plataformas configuradas para este lanzamiento.",
  },
  explore_music: {
    fr: "Explorer toute la musique",
    en: "Explore all music",
    es: "Explorar toda la música",
  },
  all_dates: { fr: "Toutes les dates", en: "All tour dates", es: "Todas las fechas" },
  notify_me: { fr: "Prévenez-moi", en: "Notify me", es: "Avísame" },
  sold_out: { fr: "Complet", en: "Sold out", es: "Agotado" },
  details: { fr: "Détails", en: "Details", es: "Detalles" },
  shop_drop: { fr: "Voir le drop", en: "Shop the drop", es: "Ver el drop" },
  donate: { fr: "Faire un don", en: "Make a donation", es: "Donar" },
  see_impact: { fr: "Voir notre impact", en: "See our impact", es: "Ver nuestro impacto" },
  volunteer: { fr: "Devenir bénévole", en: "Volunteer", es: "Voluntariado" },
  the_story: { fr: "L'histoire", en: "The story", es: "La historia" },
  join_crew: { fr: "Rejoindre le crew", en: "Join the crew", es: "Únete al crew" },
  join_list: { fr: "Je m'inscris", en: "Join the list", es: "Unirme" },
  email: { fr: "Courriel", en: "Email", es: "Correo" },
  mobile: { fr: "Mobile (optionnel)", en: "Mobile (optional)", es: "Móvil (opcional)" },
  country: { fr: "Pays", en: "Country", es: "País" },
  consent_email: {
    fr: "J'accepte de recevoir les courriels de SEDITION MUSIC.",
    en: "I agree to receive emails from SEDITION MUSIC.",
    es: "Acepto recibir correos de SEDITION MUSIC.",
  },
  consent_sms: {
    fr: "J'accepte de recevoir des SMS (optionnel).",
    en: "I agree to receive SMS messages (optional).",
    es: "Acepto recibir mensajes SMS (opcional).",
  },
  coming_soon: { fr: "Bientôt", en: "Coming soon", es: "Muy pronto" },
  in_preparation: {
    fr: "Cette section est en préparation dans l'espace d'administration.",
    en: "This section is being prepared in the admin workspace.",
    es: "Esta sección se está preparando en el panel de administración.",
  },
  back_home: { fr: "Retour à l'accueil", en: "Back home", es: "Volver al inicio" },
} satisfies Record<string, Localized>;
