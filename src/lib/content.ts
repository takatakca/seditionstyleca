import type { Localized } from "@/lib/i18n";
import heroCar from "@/assets/hero-car.jpg";
import nightlife from "@/assets/nightlife.jpg";
import posterFiesta from "@/assets/poster-fiesta.jpg";

export const media = {
  heroCar,
  nightlife,
  posterFiesta,
};

/* --------------------------------------------------------------------------
 * Local content layer.
 * Every record mirrors the future Supabase schema shape. Nothing here is
 * invented: unknown fields (artwork, streaming URLs, dates, prices, totals)
 * stay empty until an administrator enters them.
 * ----------------------------------------------------------------------- */

export type StreamingPlatform =
  | "spotify"
  | "apple_music"
  | "youtube_music"
  | "youtube"
  | "amazon_music"
  | "tidal"
  | "deezer"
  | "soundcloud"
  | "audiomack";

export const PLATFORM_LABEL: Record<StreamingPlatform, string> = {
  spotify: "Spotify",
  apple_music: "Apple Music",
  youtube_music: "YouTube Music",
  youtube: "YouTube",
  amazon_music: "Amazon Music",
  tidal: "TIDAL",
  deezer: "Deezer",
  soundcloud: "SoundCloud",
  audiomack: "Audiomack",
};

export type StreamingLink = {
  platform: StreamingPlatform;
  url: string;
  is_active: boolean;
};

export type Release = {
  id: string;
  slug: string;
  title: string;
  featuring: string | null;
  type: "single" | "album" | "feature";
  release_date: string | null;
  genre: string;
  artwork_url: string | null;
  featured: boolean;
  description: Localized;
  streaming_links: StreamingLink[];
};

export const releases: Release[] = [
  {
    id: "rel-muevelo",
    slug: "muevelo",
    title: "Muevelo",
    featuring: "Los Embemas",
    type: "single",
    release_date: "2026-04-17",
    genre: "Hip-Hop / Rap",
    artwork_url: "https://i.ytimg.com/vi/ZFRTSmW68v8/maxresdefault.jpg",
    featured: true,
    description: {
      fr: "La dernière sortie de Sédition, enregistrée avec Los Embemas. Une collaboration directe entre le Québec et Cuba.",
      en: "Sédition's latest release, recorded with Los Embemas. A direct Québec–Cuba collaboration.",
      es: "El último lanzamiento de Sédition, grabado con Los Embemas. Una colaboración directa Québec–Cuba.",
    },
    streaming_links: [
      {
        platform: "spotify",
        url: "https://open.spotify.com/intl-tr/track/0iYU1poihSQrNhBOBiXrD5",
        is_active: true,
      },
      {
        platform: "apple_music",
        url: "https://music.apple.com/us/album/muevelo-feat-los-embemas-single/1894653755",
        is_active: true,
      },
      { platform: "youtube", url: "https://www.youtube.com/watch?v=ZFRTSmW68v8", is_active: true },
      { platform: "deezer", url: "https://www.deezer.com/us/album/964439381", is_active: true },
      {
        platform: "amazon_music",
        url: "https://music.amazon.com/albums/B0GXQ9317S",
        is_active: true,
      },
    ],
  },
  {
    id: "rel-fiesta",
    slug: "fiesta",
    title: "Fiesta",
    featuring: "Itanga fuego",
    type: "single",
    release_date: null,
    genre: "Hip-Hop / Rap",
    artwork_url: "https://i.ytimg.com/vi/XAaQCu05hQE/maxresdefault.jpg",
    featured: false,
    description: {
      fr: "Titre festif du catalogue Sédition, en collaboration avec Itanga fuego.",
      en: "A festival record from the Sédition catalogue, with Itanga fuego.",
      es: "Un tema de fiesta del catálogo de Sédition, junto a Itanga fuego.",
    },
    streaming_links: [
      {
        platform: "spotify",
        url: "https://open.spotify.com/track/4jbkXF09RSNV0vn3m0vHzH",
        is_active: true,
      },
      {
        platform: "apple_music",
        url: "https://music.apple.com/us/album/fiesta-feat-itanga-fuego-single/1797323478",
        is_active: true,
      },
      { platform: "youtube", url: "https://www.youtube.com/watch?v=XAaQCu05hQE", is_active: true },
      { platform: "deezer", url: "https://www.deezer.com/en/album/713977081", is_active: true },
    ],
  },
  {
    id: "rel-maria",
    slug: "maria",
    title: "Maria",
    featuring: null,
    type: "single",
    release_date: null,
    genre: "Hip-Hop / Rap",
    artwork_url: "https://i.ytimg.com/vi/mSfrfcgUnX8/maxresdefault.jpg",
    featured: false,
    description: {
      fr: "Extrait du catalogue officiel de Sédition.",
      en: "From the official Sédition catalogue.",
      es: "Del catálogo oficial de Sédition.",
    },
    streaming_links: [
      {
        platform: "spotify",
        url: "https://open.spotify.com/intl-tr/track/2SfSh8PyMtDd83qNwiXI8O",
        is_active: true,
      },
      {
        platform: "apple_music",
        url: "https://music.apple.com/us/album/maria-single/1791412670",
        is_active: true,
      },
      { platform: "youtube", url: "https://www.youtube.com/watch?v=mSfrfcgUnX8", is_active: true },
    ],
  },
  {
    id: "rel-ma-belle-menteuse",
    slug: "ma-belle-menteuse",
    title: "Ma belle menteuse",
    featuring: null,
    type: "single",
    release_date: null,
    genre: "Hip-Hop / Rap",
    artwork_url: "https://i.ytimg.com/vi/vMURqtJfTdg/maxresdefault.jpg",
    featured: false,
    description: {
      fr: "Extrait du catalogue officiel de Sédition.",
      en: "From the official Sédition catalogue.",
      es: "Del catálogo oficial de Sédition.",
    },
    streaming_links: [
      {
        platform: "spotify",
        url: "https://open.spotify.com/intl-tr/album/7ijx1MuvJGldFHaReSlwoP",
        is_active: true,
      },
      {
        platform: "apple_music",
        url: "https://music.apple.com/us/album/ma-belle-menteuse-single/1791378573",
        is_active: true,
      },
      { platform: "youtube", url: "https://www.youtube.com/watch?v=vMURqtJfTdg", is_active: true },
    ],
  },
  {
    id: "rel-c-est-ma-vie",
    slug: "c-est-ma-vie",
    title: "C est ma vie",
    featuring: null,
    type: "single",
    release_date: null,
    genre: "Hip-Hop / Rap",
    artwork_url: "https://i.ytimg.com/vi/U2RrbnmElFM/maxresdefault.jpg",
    featured: false,
    description: {
      fr: "Extrait du catalogue officiel de Sédition.",
      en: "From the official Sédition catalogue.",
      es: "Del catálogo oficial de Sédition.",
    },
    streaming_links: [
      {
        platform: "spotify",
        url: "https://open.spotify.com/track/1zqS1aWHPTAXVu3hx6zuIA",
        is_active: true,
      },
      {
        platform: "apple_music",
        url: "https://music.apple.com/us/album/c-est-ma-vie-single/1791382224",
        is_active: true,
      },
      { platform: "youtube", url: "https://www.youtube.com/watch?v=U2RrbnmElFM", is_active: true },
      { platform: "deezer", url: "https://www.deezer.com/sk/album/699160231", is_active: true },
      { platform: "tidal", url: "https://tidal.com/album/412245601", is_active: true },
    ],
  },
  {
    id: "rel-ma-senorita",
    slug: "ma-senorita",
    title: "Ma Señorita",
    featuring: "Pat No",
    type: "single",
    release_date: null,
    genre: "Hip-Hop / Rap",
    artwork_url: "https://i.ytimg.com/vi/2_OSjayFbAY/hqdefault.jpg",
    featured: false,
    description: {
      fr: "Collaboration avec Pat No, issue du catalogue officiel.",
      en: "A collaboration with Pat No from the official catalogue.",
      es: "Colaboración con Pat No del catálogo oficial.",
    },
    streaming_links: [
      {
        platform: "spotify",
        url: "https://open.spotify.com/track/4JjtWx4BMLdVaq7chkTxMt",
        is_active: true,
      },
      {
        platform: "apple_music",
        url: "https://music.apple.com/ca/album/ma-se%C3%B1orita-feat-pat-no-single/1791416463",
        is_active: true,
      },
      { platform: "youtube", url: "https://www.youtube.com/watch?v=2_OSjayFbAY", is_active: true },
      { platform: "deezer", url: "https://www.deezer.com/en/album/699160081", is_active: true },
    ],
  },
];

export const featuredRelease = releases.find((r) => r.featured) ?? releases[0]!;

export function releaseBySlug(slug: string) {
  return releases.find((r) => r.slug === slug);
}

export function activeLinks(release: Release) {
  return release.streaming_links.filter((l) => l.is_active && l.url.trim().length > 0);
}

/* ---------------------------------- Tour --------------------------------- */

export type TourEvent = {
  id: string;
  slug: string;
  title: string;
  date: string | null;
  doors: string | null;
  venue: string | null;
  city: string;
  country: string;
  poster_url: string | null;
  ticket_url: string | null;
  status: "announced" | "on_sale" | "sold_out" | "past";
  min_price: number | null;
  vip_available: boolean;
  support: string[];
  description: Localized;
};

export const upcomingEvents: TourEvent[] = [];

export const pastEvents: TourEvent[] = [
  {
    id: "evt-fiesta-pa-mi-gente",
    slug: "fiesta-pa-mi-gente",
    title: "Fiesta Pa' Mi Gente",
    date: null,
    doors: null,
    venue: "Círculo del Central",
    city: "Matanzas",
    country: "Cuba",
    poster_url: media.posterFiesta,
    ticket_url: null,
    status: "past",
    min_price: null,
    vip_available: false,
    support: ["Los Embemas", "Fran' La Aldea", "Electro DJ Oskar MC"],
    description: {
      fr: "Affiche d'archive. Les informations de l'événement seront confirmées et saisies dans l'administration avant publication.",
      en: "Archive poster. Event details will be confirmed and entered in the admin before publication.",
      es: "Cartel de archivo. Los detalles se confirmarán en el panel antes de publicarse.",
    },
  },
];

/* ------------------------------- On the road ----------------------------- */

export type RoadEntry = {
  id: string;
  city: string;
  country: string;
  label: Localized;
  image_url: string | null;
};

export const roadEntries: RoadEntry[] = [
  {
    id: "road-1",
    city: "Matanzas",
    country: "Cuba",
    label: { fr: "Nuit de spectacle", en: "Show night", es: "Noche de show" },
    image_url: media.nightlife,
  },
  {
    id: "road-2",
    city: "La Havane",
    country: "Cuba",
    label: { fr: "Dans les rues", en: "In the streets", es: "En las calles" },
    image_url: media.heroCar,
  },
  {
    id: "road-3",
    city: "Matanzas",
    country: "Cuba",
    label: { fr: "Affiche de tournée", en: "Tour poster", es: "Cartel de gira" },
    image_url: media.posterFiesta,
  },
];

/* ---------------------------------- Shop --------------------------------- */

export type ShopCategory = { id: string; label: Localized; note: Localized };

export const shopCategories: ShopCategory[] = [
  {
    id: "tees",
    label: { fr: "T-shirts", en: "Tees", es: "Camisetas" },
    note: {
      fr: "Coupe lourde, sérigraphie",
      en: "Heavyweight, screen printed",
      es: "Algodón pesado, serigrafía",
    },
  },
  {
    id: "hoodies",
    label: { fr: "Hoodies", en: "Hoodies", es: "Hoodies" },
    note: { fr: "Édition tournée", en: "Tour edition", es: "Edición gira" },
  },
  {
    id: "hats",
    label: { fr: "Casquettes", en: "Hats", es: "Gorras" },
    note: { fr: "Brodé SEDITION", en: "SEDITION embroidery", es: "Bordado SEDITION" },
  },
  {
    id: "accessories",
    label: { fr: "Accessoires", en: "Accessories", es: "Accesorios" },
    note: {
      fr: "Laminates, chaînes, stickers",
      en: "Laminates, chains, stickers",
      es: "Laminados, cadenas, stickers",
    },
  },
  {
    id: "music",
    label: { fr: "Musique physique", en: "Physical music", es: "Música física" },
    note: { fr: "CD et vinyle", en: "CD and vinyl", es: "CD y vinilo" },
  },
  {
    id: "limited",
    label: { fr: "Édition limitée", en: "Limited", es: "Limitada" },
    note: { fr: "Numérotée", en: "Numbered", es: "Numerada" },
  },
  {
    id: "tour-exclusives",
    label: { fr: "Exclusivités tournée", en: "Tour exclusives", es: "Exclusivos de gira" },
    note: { fr: "Vendu sur place", en: "Sold on the road", es: "Solo en la gira" },
  },
];

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number | null;
  currency: string;
  image_url: string | null;
  status: "draft" | "published" | "sold_out";
};

export const products: Product[] = [];

/* --------------------------------- Impact -------------------------------- */

export type ImpactCampaign = {
  id: string;
  slug: string;
  title: Localized;
  summary: Localized;
  goal_amount: number | null;
  raised_amount: number | null;
  image_url: string | null;
  status: "draft" | "active";
};

export const impactCampaigns: ImpactCampaign[] = [
  {
    id: "imp-clothing",
    slug: "clothing-donations",
    title: { fr: "Dons de vêtements", en: "Clothing donations", es: "Donación de ropa" },
    summary: {
      fr: "Collecte et distribution de vêtements pendant les séjours à Cuba.",
      en: "Collecting and distributing clothing during the Cuba residencies.",
      es: "Recolección y distribución de ropa durante las estancias en Cuba.",
    },
    goal_amount: null,
    raised_amount: null,
    image_url: media.nightlife,
    status: "draft",
  },
  {
    id: "imp-food",
    slug: "food-support",
    title: { fr: "Aide alimentaire", en: "Food support", es: "Apoyo alimentario" },
    summary: {
      fr: "Soutien direct aux familles des quartiers où nous jouons.",
      en: "Direct support to families in the neighbourhoods where we perform.",
      es: "Apoyo directo a familias de los barrios donde tocamos.",
    },
    goal_amount: null,
    raised_amount: null,
    image_url: media.heroCar,
    status: "draft",
  },
  {
    id: "imp-youth-music",
    slug: "youth-music",
    title: { fr: "Jeunesse & musique", en: "Youth & music", es: "Juventud y música" },
    summary: {
      fr: "Projets musicaux avec les artistes et les jeunes de Matanzas.",
      en: "Music projects with young people and artists in Matanzas.",
      es: "Proyectos musicales con jóvenes y artistas de Matanzas.",
    },
    goal_amount: null,
    raised_amount: null,
    image_url: media.posterFiesta,
    status: "draft",
  },
];

/* --------------------------------- Story --------------------------------- */

export type StoryChapter = { id: string; title: Localized; body: Localized };

export const storyChapters: StoryChapter[] = [
  {
    id: "chapter-quebec",
    title: { fr: "Québec", en: "Québec", es: "Québec" },
    body: {
      fr: "Chapitre éditorial en attente du texte approuvé par l'artiste. Le contenu sera saisi dans l'administration.",
      en: "Editorial chapter awaiting artist-approved copy. Content will be entered in the admin.",
      es: "Capítulo editorial pendiente del texto aprobado por el artista.",
    },
  },
  {
    id: "chapter-cuba",
    title: { fr: "Cuba", en: "Cuba", es: "Cuba" },
    body: {
      fr: "Chapitre éditorial en attente du texte approuvé par l'artiste.",
      en: "Editorial chapter awaiting artist-approved copy.",
      es: "Capítulo editorial pendiente del texto aprobado por el artista.",
    },
  },
  {
    id: "chapter-road",
    title: { fr: "La route", en: "The road", es: "La ruta" },
    body: {
      fr: "Chapitre éditorial en attente du texte approuvé par l'artiste.",
      en: "Editorial chapter awaiting artist-approved copy.",
      es: "Capítulo editorial pendiente del texto aprobado por el artista.",
    },
  },
];

/* ------------------------------ Membership ------------------------------- */

export type Tier = {
  id: string;
  name: string;
  price: number | null;
  interval: "free" | "month";
  benefits: Localized[];
  highlight: boolean;
};

export const tiers: Tier[] = [
  {
    id: "free",
    name: "FREE",
    price: 0,
    interval: "free",
    benefits: [
      { fr: "Compte fan", en: "Fan account", es: "Cuenta de fan" },
      { fr: "Alertes de tournée", en: "Tour alerts", es: "Alertas de gira" },
      { fr: "Notifications de sorties", en: "Release notifications", es: "Avisos de lanzamientos" },
      { fr: "Liste de souhaits", en: "Wishlist", es: "Lista de deseos" },
    ],
    highlight: false,
  },
  {
    id: "backstage",
    name: "BACKSTAGE",
    price: null,
    interval: "month",
    benefits: [
      { fr: "Médias exclusifs", en: "Exclusive media", es: "Contenido exclusivo" },
      {
        fr: "Accès anticipé aux billets",
        en: "Early ticket access",
        es: "Acceso anticipado a entradas",
      },
      { fr: "Drops exclusifs", en: "Exclusive drops", es: "Drops exclusivos" },
      { fr: "Journal de tournée", en: "Tour journal", es: "Diario de gira" },
    ],
    highlight: true,
  },
  {
    id: "vip",
    name: "VIP",
    price: null,
    interval: "month",
    benefits: [
      { fr: "Tout Backstage", en: "Everything in Backstage", es: "Todo Backstage" },
      {
        fr: "Préventes VIP sélectionnées",
        en: "Selected VIP presales",
        es: "Preventas VIP seleccionadas",
      },
      {
        fr: "Sorties et drops premium",
        en: "Premium releases and drops",
        es: "Lanzamientos premium",
      },
      {
        fr: "Expériences sélectionnées",
        en: "Selected experiences",
        es: "Experiencias seleccionadas",
      },
    ],
    highlight: false,
  },
];

/* --------------------------- Videos / Journal ---------------------------- */

export type VideoCategory = "official" | "live" | "cuba" | "road" | "behind";

export type Video = {
  id: string;
  slug: string;
  title: string;
  youtube_id: string | null;
  thumbnail_url: string | null;
  release_slug: string | null;
  category: VideoCategory;
  featured: boolean;
};

/** Thumbnail served by YouTube itself — never a generated/fake frame. */
/** These uploads have no max-resolution thumbnail on YouTube — maxresdefault
 *  returns the grey placeholder — so serve the HQ frame instead. */
const NO_MAXRES = new Set(["rZGLX20xQS4", "KZJ1TQsksTo", "2_OSjayFbAY"]);

export function youtubeThumb(id: string, quality: "hq" | "max" = "max") {
  const q = quality === "max" && NO_MAXRES.has(id) ? "hq" : quality;
  return `https://i.ytimg.com/vi/${id}/${q === "max" ? "maxresdefault" : "hqdefault"}.jpg`;
}

export function youtubeWatch(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}

/** Verified official uploads from https://www.youtube.com/@seditionmusic */
export const videos: Video[] = [
  {
    id: "vid-muevelo",
    slug: "muevelo",
    title: "Sedition ❌ Los Embemas — Muevelo (Clip Officiel)",
    youtube_id: "ZFRTSmW68v8",
    thumbnail_url: null,
    release_slug: "muevelo",
    category: "official",
    featured: true,
  },
  {
    id: "vid-no-puedes",
    slug: "no-puedes",
    title: "Sédition ❌ F. L. A. — No Puedes",
    youtube_id: "rZGLX20xQS4",
    thumbnail_url: null,
    release_slug: null,
    category: "official",
    featured: false,
  },
  {
    id: "vid-caliente",
    slug: "caliente",
    title: "Sédition — Caliente",
    youtube_id: "KZJ1TQsksTo",
    thumbnail_url: null,
    release_slug: null,
    category: "official",
    featured: false,
  },
  {
    id: "vid-ma-senorita",
    slug: "ma-senorita",
    title: "Sédition ❌ Pat No — Ma Señorita",
    youtube_id: "2_OSjayFbAY",
    thumbnail_url: null,
    release_slug: "ma-senorita",
    category: "official",
    featured: false,
  },
  {
    id: "vid-fiesta",
    slug: "fiesta",
    title: "Sédition ❌ Itanga fuego — Fiesta",
    youtube_id: "XAaQCu05hQE",
    thumbnail_url: null,
    release_slug: "fiesta",
    category: "official",
    featured: false,
  },
  {
    id: "vid-c-est-ma-vie",
    slug: "c-est-ma-vie",
    title: "Sédition — C'est ma vie",
    youtube_id: "U2RrbnmElFM",
    thumbnail_url: null,
    release_slug: "c-est-ma-vie",
    category: "official",
    featured: false,
  },
  {
    id: "vid-maria",
    slug: "maria",
    title: "Sédition — Maria",
    youtube_id: "mSfrfcgUnX8",
    thumbnail_url: null,
    release_slug: "maria",
    category: "official",
    featured: false,
  },
  {
    id: "vid-ma-belle-menteuse",
    slug: "ma-belle-menteuse",
    title: "Sédition — Ma belle menteuse",
    youtube_id: "vMURqtJfTdg",
    thumbnail_url: null,
    release_slug: "ma-belle-menteuse",
    category: "official",
    featured: false,
  },
];

export const featuredVideo = videos.find((v) => v.featured) ?? videos[0]!;

export function videosForRelease(slug: string) {
  return videos.filter((v) => v.release_slug === slug);
}

export type JournalPost = {
  id: string;
  slug: string;
  title: Localized;
  excerpt: Localized;
  image_url: string | null;
  published_at: string | null;
};

export const journalPosts: JournalPost[] = [];

/* ------------------------------ Social links ----------------------------- */

/** Verified, artist-supplied destinations only. Never invent a network. */
export const socialLinks: { platform: string; url: string }[] = [
  { platform: "Instagram", url: "https://www.instagram.com/sedition_oficial" },
  { platform: "YouTube", url: "https://www.youtube.com/@seditionmusic" },
  { platform: "Facebook", url: "https://www.facebook.com/jf.vezina1" },
];

export const INSTAGRAM_URL = "https://www.instagram.com/sedition_oficial";
export const YOUTUBE_URL = "https://www.youtube.com/@seditionmusic";
/** Personal profile supplied by the artist — outbound link only, not a Page connection. */
export const FACEBOOK_URL = "https://www.facebook.com/jf.vezina1";
/** Cuba documentary video supplied by the artist. */
export const FACEBOOK_CUBA_VIDEO_URL = "https://www.facebook.com/share/v/1LcqhzxYub/";

export const globalStreaming: { platform: StreamingPlatform; url: string }[] = [];
