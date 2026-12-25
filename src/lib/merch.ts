import type { Localized } from "@/lib/i18n";
import { media } from "@/lib/content";
import mockTee from "@/assets/merch-tee.jpg";
import mockHoodie from "@/assets/merch-hoodie.jpg";
import mockCap from "@/assets/merch-cap.jpg";
import mockPoster from "@/assets/merch-poster.jpg";
import mockMusic from "@/assets/merch-music.jpg";
import mockAccessories from "@/assets/merch-accessories.jpg";

/* -------------------------------------------------------------------------- */
/*  SEDITION DROP 001 — QUÉBEC × CUBA                                          */
/*                                                                            */
/*  Every item below is a DEMO / PREVIEW concept: is_demo = true and           */
/*  status = "preview". Preview products can be browsed, can demonstrate       */
/*  variants and can be placed in the bag for UX testing, but they can never   */
/*  enter a production checkout, decrement real inventory, or count toward     */
/*  TAKATAK sales analytics. Admin converts PREVIEW → LIVE only once real      */
/*  price, SKU, manufacturer, inventory, imagery and shipping are approved.    */
/*                                                                            */
/*  Nothing here invents fabric weights, compositions, manufacturers,          */
/*  countries of origin, measurements or prices.                               */
/* -------------------------------------------------------------------------- */

export const ACTIVE_COLLECTION = "SEDITION DROP 001";
export const ACTIVE_COLLECTION_TAGLINE = "QUÉBEC × CUBA";

/** Business rule: this is the FULFILLMENT window, never a delivery promise. */
export const SHIPPING_NOTICE: Localized = {
  en: "Ships within 12–14 days after purchase.",
  fr: "Expédition dans un délai de 12 à 14 jours suivant l'achat.",
  es: "Envío dentro de 12 a 14 días después de la compra.",
};

export const SHIPPING_NOTICE_LONG: Localized = {
  en: "Ships within 12–14 days after purchase. This is the shipment window, not a delivery date — transit time follows shipment.",
  fr: "Expédition dans un délai de 12 à 14 jours suivant l'achat. Il s'agit du délai d'expédition, pas d'une date de livraison — le transport s'ajoute ensuite.",
  es: "Envío dentro de 12 a 14 días después de la compra. Es la ventana de envío, no una fecha de entrega — el transporte se suma después.",
};

export const SHIP_WINDOW_DAYS = { start: 12, end: 14 } as const;

/** Estimated SHIP window (not delivery) for a purchase date. */
export function estimatedShipWindow(purchasedAt: Date) {
  const start = new Date(purchasedAt);
  start.setDate(start.getDate() + SHIP_WINDOW_DAYS.start);
  const end = new Date(purchasedAt);
  end.setDate(end.getDate() + SHIP_WINDOW_DAYS.end);
  return { estimated_ship_start: start, estimated_ship_end: end };
}

/* ------------------------------- Taxonomy -------------------------------- */

export type CategoryId =
  "tees" | "hoodies" | "headwear" | "music" | "posters" | "accessories" | "limited" | "tour";

export type MerchCategory = { id: CategoryId; label: Localized };

export const merchCategories: MerchCategory[] = [
  { id: "tees", label: { fr: "T-shirts", en: "Tees", es: "Camisetas" } },
  { id: "hoodies", label: { fr: "Hoodies", en: "Hoodies", es: "Hoodies" } },
  { id: "headwear", label: { fr: "Casquettes", en: "Headwear", es: "Gorras" } },
  { id: "music", label: { fr: "Musique", en: "Music", es: "Música" } },
  { id: "posters", label: { fr: "Affiches", en: "Posters", es: "Carteles" } },
  { id: "accessories", label: { fr: "Accessoires", en: "Accessories", es: "Accesorios" } },
  { id: "limited", label: { fr: "Limitée", en: "Limited", es: "Limitada" } },
  { id: "tour", label: { fr: "Tournée", en: "Tour", es: "Gira" } },
];

export type CollectionId =
  "drop-001" | "muevelo" | "essentials" | "tour" | "music" | "accessories" | "limited";

export type MerchCollection = { id: CollectionId; name: string; blurb: Localized };

export const merchCollections: MerchCollection[] = [
  {
    id: "drop-001",
    name: "DROP 001",
    blurb: {
      fr: "La première collection SEDITION — Québec × Cuba.",
      en: "The first SEDITION collection — Québec × Cuba.",
      es: "La primera colección SEDITION — Québec × Cuba.",
    },
  },
  {
    id: "muevelo",
    name: "MUEVELO",
    blurb: {
      fr: "Pièces liées au clip Muevelo.",
      en: "Pieces tied to the Muevelo video.",
      es: "Piezas ligadas al vídeo Muevelo.",
    },
  },
  {
    id: "essentials",
    name: "ESSENTIALS",
    blurb: { fr: "Le noyau permanent.", en: "The permanent core.", es: "El núcleo permanente." },
  },
  {
    id: "tour",
    name: "TOUR",
    blurb: { fr: "Culture de tournée.", en: "Road culture.", es: "Cultura de gira." },
  },
  {
    id: "music",
    name: "MUSIC",
    blurb: { fr: "Formats physiques.", en: "Physical formats.", es: "Formatos físicos." },
  },
  {
    id: "accessories",
    name: "ACCESSORIES",
    blurb: { fr: "Petites pièces.", en: "Small pieces.", es: "Piezas pequeñas." },
  },
  {
    id: "limited",
    name: "LIMITED",
    blurb: { fr: "Concepts limités.", en: "Limited concepts.", es: "Conceptos limitados." },
  },
];

/* -------------------------------- Products ------------------------------- */

export type VariantAxis = "size" | "color" | "format" | "dimension" | "device";

export type MerchVariant = {
  id: string;
  sku: string | null;
  size: string | null;
  color: string | null;
  style: string | null;
  price: number | null;
  compare_at_price: number | null;
  inventory_quantity: number | null;
  status: "preview" | "live" | "sold_out";
};

export type MerchProduct = {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  collections: CollectionId[];
  /** Which selectors the UI is allowed to render. A cap never shows apparel sizes. */
  axes: VariantAxis[];
  description: Localized;
  /** Non-negotiable customer-facing clarification, e.g. collectible ≠ credential. */
  notice?: Localized;
  image_url: string | null;
  currency: string;
  price: number | null;
  is_demo: boolean;
  status: "preview" | "live" | "archived";
  variants: MerchVariant[];
};

let seq = 0;
const vid = () => `v${(++seq).toString().padStart(3, "0")}`;

function variants(rows: Array<{ size?: string; color?: string; style?: string }>): MerchVariant[] {
  return rows.map((r) => ({
    id: vid(),
    sku: null,
    size: r.size ?? null,
    color: r.color ?? null,
    style: r.style ?? null,
    price: null,
    compare_at_price: null,
    inventory_quantity: null,
    status: "preview" as const,
  }));
}

function cross(sizes: string[], colors: string[]) {
  return sizes.flatMap((size) => colors.map((color) => ({ size, color })));
}

type Draft = {
  slug: string;
  name: string;
  category: CategoryId;
  collections: CollectionId[];
  axes: VariantAxis[];
  description: Localized;
  notice?: Localized;
  image?: string;
  rows: Array<{ size?: string; color?: string; style?: string }>;
};

function build(d: Draft, i: number): MerchProduct {
  const fallback: Record<CategoryId, string> = {
    tees: mockTee,
    hoodies: mockHoodie,
    headwear: mockCap,
    music: mockMusic,
    posters: mockPoster,
    accessories: mockAccessories,
    limited: mockHoodie,
    tour: mockAccessories,
  };
  return {
    id: `p${(i + 1).toString().padStart(3, "0")}`,
    slug: d.slug,
    name: d.name,
    category: d.category,
    collections: d.collections,
    axes: d.axes,
    description: d.description,
    ...(d.notice ? { notice: d.notice } : {}),
    image_url: d.image ?? fallback[d.category],
    currency: "CAD",
    price: null,
    is_demo: true,
    status: "preview",
    variants: variants(d.rows),
  };
}

const APPAREL_XS_3XL = ["XS", "S", "M", "L", "XL", "2XL", "3XL"];
const APPAREL_S_3XL = ["S", "M", "L", "XL", "2XL", "3XL"];
const APPAREL_S_2XL = ["S", "M", "L", "XL", "2XL"];
const APPAREL_XS_2XL = ["XS", "S", "M", "L", "XL", "2XL"];

const drafts: Draft[] = [
  {
    slug: "sedition-signature-tee",
    name: "SEDITION SIGNATURE TEE",
    category: "tees",
    collections: ["drop-001", "essentials"],
    axes: ["size", "color"],
    description: {
      fr: "T-shirt d'artiste lourd. Petit traitement SEDITION sur la poitrine, SEDITION MUSIC / QUÉBEC × CUBA au dos.",
      en: "Heavyweight artist tee. Small SEDITION chest treatment, SEDITION MUSIC / QUÉBEC × CUBA across the back.",
      es: "Camiseta de artista pesada. Pequeño tratamiento SEDITION en el pecho, SEDITION MUSIC / QUÉBEC × CUBA en la espalda.",
    },
    rows: cross(APPAREL_XS_3XL, ["BLACK", "BONE"]),
  },
  {
    slug: "muevelo-oversized-tee",
    name: "MUEVELO OVERSIZED TEE",
    category: "tees",
    collections: ["drop-001", "muevelo"],
    axes: ["size", "color"],
    description: {
      fr: "Coupe oversize. Graphique MUEVELO devant, traitement SEDITION × LOS EMBEMAS au dos.",
      en: "Oversized cut. MUEVELO graphic on the front, SEDITION × LOS EMBEMAS treatment on the back.",
      es: "Corte oversize. Gráfico MUEVELO delante, tratamiento SEDITION × LOS EMBEMAS detrás.",
    },
    rows: cross(APPAREL_S_3XL, ["VINTAGE BLACK", "WASHED CHARCOAL"]),
  },
  {
    slug: "havana-after-dark-tee",
    name: "HAVANA AFTER DARK TEE",
    category: "tees",
    collections: ["drop-001", "tour"],
    axes: ["size", "color"],
    description: {
      fr: "Graphique HAVANA / AFTER DARK — SEDITION MUSIC.",
      en: "HAVANA / AFTER DARK graphic — SEDITION MUSIC.",
      es: "Gráfico HAVANA / AFTER DARK — SEDITION MUSIC.",
    },
    rows: cross(APPAREL_XS_2XL, ["BLACK", "CUBA BLUE", "OFF-WHITE"]),
  },
  {
    slug: "sedition-heavyweight-hoodie",
    name: "SEDITION HEAVYWEIGHT HOODIE",
    category: "hoodies",
    collections: ["drop-001", "essentials"],
    axes: ["size", "color"],
    description: {
      fr: "Hoodie oversize. Petite broderie devant, grande œuvre au dos.",
      en: "Oversized hoodie. Small front embroidery, large back artwork.",
      es: "Hoodie oversize. Bordado pequeño delante, arte grande detrás.",
    },
    rows: cross(APPAREL_S_3XL, ["BLACK", "CHARCOAL", "BONE"]),
  },
  {
    slug: "quebec-cuba-hoodie",
    name: "QUÉBEC × CUBA HOODIE",
    category: "hoodies",
    collections: ["drop-001", "essentials"],
    axes: ["size", "color"],
    description: {
      fr: "Croisement culturel Québec / Cuba traité comme un vêtement de scène, pas comme un souvenir touristique.",
      en: "A Québec / Cuba crossover treated as stage clothing, not tourist merchandise.",
      es: "Cruce Québec / Cuba tratado como ropa de escenario, no como recuerdo turístico.",
    },
    rows: cross(APPAREL_S_3XL, ["BLACK", "STONE"]),
  },
  {
    slug: "sedition-zip-hoodie",
    name: "SEDITION ZIP HOODIE",
    category: "hoodies",
    collections: ["drop-001", "essentials"],
    axes: ["size", "color"],
    description: {
      fr: "Hoodie zippé SEDITION.",
      en: "SEDITION full-zip hoodie.",
      es: "Hoodie con cremallera SEDITION.",
    },
    rows: cross(APPAREL_S_2XL, ["BLACK"]),
  },
  {
    slug: "sedition-trucker-cap",
    name: "SEDITION TRUCKER CAP",
    category: "headwear",
    collections: ["drop-001", "accessories"],
    axes: ["color"],
    description: {
      fr: "Casquette trucker, taille unique ajustable.",
      en: "Trucker cap, one size adjustable.",
      es: "Gorra trucker, talla única ajustable.",
    },
    rows: [
      { size: "ONE SIZE", color: "BLACK / BLACK" },
      { size: "ONE SIZE", color: "BLACK / CUBA BLUE" },
      { size: "ONE SIZE", color: "BLACK / RED" },
    ],
  },
  {
    slug: "havana-snapback",
    name: "HAVANA SNAPBACK",
    category: "headwear",
    collections: ["drop-001", "accessories"],
    axes: ["color"],
    description: {
      fr: "Snapback ajustable.",
      en: "Adjustable snapback.",
      es: "Snapback ajustable.",
    },
    rows: [
      { size: "ADJUSTABLE", color: "BLACK" },
      { size: "ADJUSTABLE", color: "CREAM" },
    ],
  },
  {
    slug: "sedition-low-profile-cap",
    name: "SEDITION LOW-PROFILE CAP",
    category: "headwear",
    collections: ["drop-001", "accessories"],
    axes: ["color"],
    description: {
      fr: "Casquette profil bas, ajustable.",
      en: "Low-profile cap, adjustable.",
      es: "Gorra de perfil bajo, ajustable.",
    },
    rows: [
      { size: "ADJUSTABLE", color: "BLACK" },
      { size: "ADJUSTABLE", color: "BONE" },
      { size: "ADJUSTABLE", color: "CUBA BLUE" },
    ],
  },
  {
    slug: "muevelo-cd",
    name: "MUEVELO CD",
    category: "music",
    collections: ["drop-001", "muevelo", "music"],
    axes: ["format"],
    description: {
      fr: "CD standard. L'œuvre officielle est utilisée dès qu'elle est fournie.",
      en: "Standard CD. Official artwork is used as soon as it is supplied.",
      es: "CD estándar. Se usa el arte oficial en cuanto se entrega.",
    },
    rows: [{ style: "STANDARD CD" }],
  },
  {
    slug: "muevelo-collector-cd",
    name: "MUEVELO COLLECTOR CD",
    category: "music",
    collections: ["drop-001", "muevelo", "music", "limited"],
    axes: ["format"],
    description: {
      fr: "Édition collector. Aucune numérotation n'est annoncée tant qu'elle n'est pas confirmée.",
      en: "Collector edition. No numbered edition is claimed until confirmed.",
      es: "Edición de coleccionista. No se anuncia numeración hasta confirmarla.",
    },
    rows: [{ style: "COLLECTOR EDITION" }],
  },
  {
    slug: "sedition-vinyl-concept",
    name: "SEDITION VINYL CONCEPT",
    category: "music",
    collections: ["drop-001", "music", "limited"],
    axes: ["format"],
    description: {
      fr: "Concept 12\" — aperçu uniquement jusqu'à confirmation du pressage.",
      en: '12" concept — preview only until pressing is confirmed.',
      es: 'Concepto de 12" — solo vista previa hasta confirmar el prensado.',
    },
    rows: [{ style: '12" VINYL' }],
  },
  {
    slug: "muevelo-poster",
    name: "MUEVELO POSTER",
    category: "posters",
    collections: ["drop-001", "muevelo"],
    axes: ["dimension"],
    description: {
      fr: "Affiche imprimée.",
      en: "Printed poster.",
      es: "Cartel impreso.",
    },
    rows: [{ style: "18 × 24" }, { style: "24 × 36" }],
  },
  {
    slug: "fiesta-pa-mi-gente-poster",
    name: "FIESTA PA' MI GENTE POSTER",
    category: "posters",
    collections: ["drop-001", "tour"],
    axes: ["dimension"],
    image: media.posterFiesta,
    description: {
      fr: "Affiche officielle de la soirée Fiesta Pa' Mi Gente.",
      en: "Official Fiesta Pa' Mi Gente show poster.",
      es: "Cartel oficial de Fiesta Pa' Mi Gente.",
    },
    rows: [{ style: "18 × 24" }, { style: "24 × 36" }],
  },
  {
    slug: "sedition-poster-pack",
    name: "SEDITION POSTER PACK",
    category: "posters",
    collections: ["drop-001", "accessories"],
    axes: ["format"],
    description: {
      fr: "Ensemble de trois affiches.",
      en: "Three poster set.",
      es: "Set de tres carteles.",
    },
    rows: [{ style: "3 POSTER SET" }],
  },
  {
    slug: "sedition-bandana",
    name: "SEDITION BANDANA",
    category: "accessories",
    collections: ["drop-001", "accessories"],
    axes: ["color"],
    description: {
      fr: "Bandana, taille unique.",
      en: "Bandana, one size.",
      es: "Bandana, talla única.",
    },
    rows: [
      { size: "ONE SIZE", color: "BLACK" },
      { size: "ONE SIZE", color: "RED" },
      { size: "ONE SIZE", color: "CUBA BLUE" },
    ],
  },
  {
    slug: "sedition-canvas-tote",
    name: "SEDITION CANVAS TOTE",
    category: "accessories",
    collections: ["drop-001", "accessories"],
    axes: ["color"],
    description: { fr: "Tote en toile.", en: "Canvas tote.", es: "Bolsa de lona." },
    rows: [{ color: "BLACK" }, { color: "NATURAL" }],
  },
  {
    slug: "sedition-crew-socks",
    name: "SEDITION CREW SOCKS",
    category: "accessories",
    collections: ["drop-001", "accessories"],
    axes: ["size", "color"],
    description: { fr: "Chaussettes crew.", en: "Crew socks.", es: "Calcetines crew." },
    rows: cross(["S/M", "L/XL"], ["BLACK", "WHITE"]),
  },
  {
    slug: "backstage-collector-lanyard",
    name: "BACKSTAGE COLLECTOR LANYARD",
    category: "accessories",
    collections: ["drop-001", "tour", "accessories"],
    axes: ["format"],
    description: {
      fr: "Lanyard de collection inspiré des laminates de tournée.",
      en: "Collector lanyard inspired by tour laminates.",
      es: "Lanyard de colección inspirado en los laminados de gira.",
    },
    notice: {
      fr: "ARTICLE DE COLLECTION — CE N'EST PAS UN ACCRÉDITATION D'ÉVÉNEMENT. N'offre aucun accès aux coulisses.",
      en: "COLLECTIBLE ITEM — NOT AN EVENT CREDENTIAL. Grants no backstage access of any kind.",
      es: "ARTÍCULO DE COLECCIÓN — NO ES UNA ACREDITACIÓN. No da ningún acceso a backstage.",
    },
    rows: [{ style: "COLLECTOR LANYARD" }],
  },
  {
    slug: "sedition-sticker-pack",
    name: "SEDITION STICKER PACK",
    category: "accessories",
    collections: ["drop-001", "accessories"],
    axes: ["format"],
    description: {
      fr: "Concepts : SEDITION, MUEVELO, QUÉBEC × CUBA, HAVANA, marques.",
      en: "Concepts: SEDITION, MUEVELO, QUÉBEC × CUBA, HAVANA, brand marks.",
      es: "Conceptos: SEDITION, MUEVELO, QUÉBEC × CUBA, HAVANA, marcas.",
    },
    rows: [{ style: "STICKER PACK" }],
  },
  {
    slug: "sedition-phone-case",
    name: "SEDITION PHONE CASE",
    category: "accessories",
    collections: ["drop-001", "accessories"],
    axes: ["device"],
    description: {
      fr: "Coque. Les modèles disponibles sont configurés dans l'administration — rien n'est codé en dur.",
      en: "Phone case. Available models are configured in admin — no device list is hard-coded.",
      es: "Funda. Los modelos disponibles se configuran en el panel — nada está fijado en el código.",
    },
    rows: [
      { style: "IPHONE · 15" },
      { style: "IPHONE · 15 PRO" },
      { style: "IPHONE · 16" },
      { style: "SAMSUNG · GALAXY S24" },
      { style: "GOOGLE · PIXEL 8" },
    ],
  },
  {
    slug: "sedition-limited-jacket",
    name: "SEDITION LIMITED JACKET",
    category: "limited",
    collections: ["drop-001", "limited", "tour"],
    axes: ["size"],
    description: {
      fr: "Veste inspirée du workwear de tournée. Concept limité.",
      en: "Tour / workwear inspired jacket. Limited concept.",
      es: "Chaqueta inspirada en el workwear de gira. Concepto limitado.",
    },
    rows: APPAREL_S_2XL.map((size) => ({ size, color: "BLACK" })),
  },
  {
    slug: "sedition-heavy-crewneck",
    name: "SEDITION HEAVY CREWNECK",
    category: "hoodies",
    collections: ["drop-001", "essentials"],
    axes: ["size", "color"],
    description: { fr: "Crewneck lourd.", en: "Heavy crewneck.", es: "Sudadera pesada." },
    rows: cross(APPAREL_S_3XL, ["BLACK", "HEATHER", "BONE"]),
  },
  {
    slug: "sedition-cuba-football-jersey",
    name: "SEDITION CUBA FOOTBALL JERSEY",
    category: "limited",
    collections: ["drop-001", "limited", "tour"],
    axes: ["size"],
    description: {
      fr: "Maillot original SEDITION — aucune imitation d'un maillot professionnel protégé.",
      en: "Original SEDITION jersey — no protected professional team design is imitated.",
      es: "Camiseta original SEDITION — no imita ningún diseño profesional protegido.",
    },
    rows: APPAREL_S_3XL.map((size) => ({ size })),
  },

  /* ----------------------- Extra funky preview pieces --------------------- */
  {
    slug: "sedition-bucket-hat",
    name: "SEDITION BUCKET HAT",
    category: "headwear",
    collections: ["drop-001", "accessories"],
    axes: ["color"],
    description: {
      fr: "Bob SEDITION.",
      en: "SEDITION bucket hat.",
      es: "Sombrero bucket SEDITION.",
    },
    rows: [
      { size: "ONE SIZE", color: "BLACK" },
      { size: "ONE SIZE", color: "CUBA BLUE" },
    ],
  },
  {
    slug: "quebec-cuba-reversible-scarf",
    name: "QUÉBEC × CUBA REVERSIBLE SCARF",
    category: "accessories",
    collections: ["drop-001", "limited"],
    axes: ["format"],
    description: {
      fr: "Écharpe réversible Québec / Cuba.",
      en: "Reversible Québec / Cuba scarf.",
      es: "Bufanda reversible Québec / Cuba.",
    },
    rows: [{ style: "REVERSIBLE" }],
  },
  {
    slug: "sedition-tour-towel",
    name: "SEDITION TOUR TOWEL",
    category: "tour",
    collections: ["drop-001", "tour"],
    axes: ["format"],
    description: { fr: "Serviette de tournée.", en: "Tour towel.", es: "Toalla de gira." },
    rows: [{ style: "ONE SIZE" }],
  },
  {
    slug: "sedition-embroidered-beanie",
    name: "SEDITION EMBROIDERED BEANIE",
    category: "headwear",
    collections: ["drop-001", "essentials"],
    axes: ["color"],
    description: { fr: "Tuque brodée.", en: "Embroidered beanie.", es: "Gorro bordado." },
    rows: [
      { size: "ONE SIZE", color: "BLACK" },
      { size: "ONE SIZE", color: "BONE" },
    ],
  },
  {
    slug: "sedition-chrome-keychain",
    name: "SEDITION CHROME KEYCHAIN",
    category: "accessories",
    collections: ["drop-001", "accessories"],
    axes: ["format"],
    description: {
      fr: "Porte-clés logo chromé.",
      en: "Chrome logo keychain.",
      es: "Llavero con logo cromado.",
    },
    rows: [{ style: "CHROME" }],
  },
  {
    slug: "muevelo-cassette-concept",
    name: "MUEVELO CASSETTE CONCEPT",
    category: "music",
    collections: ["drop-001", "muevelo", "music", "limited"],
    axes: ["format"],
    description: {
      fr: "Concept cassette — aperçu uniquement.",
      en: "Cassette concept — preview only.",
      es: "Concepto de casete — solo vista previa.",
    },
    rows: [{ style: "CASSETTE" }],
  },
  {
    slug: "sedition-lyric-journal",
    name: "SEDITION LYRIC JOURNAL",
    category: "accessories",
    collections: ["drop-001", "accessories"],
    axes: ["format"],
    description: { fr: "Carnet de textes.", en: "Lyric notebook.", es: "Cuaderno de letras." },
    rows: [{ style: "NOTEBOOK" }],
  },
  {
    slug: "sedition-tour-photo-book",
    name: "SEDITION TOUR PHOTO BOOK",
    category: "tour",
    collections: ["drop-001", "tour", "limited"],
    axes: ["format"],
    description: {
      fr: "Livre photo de tournée — contenu à confirmer.",
      en: "Tour photo book — contents to be confirmed.",
      es: "Libro de fotos de gira — contenido por confirmar.",
    },
    rows: [{ style: "PHOTO BOOK" }],
  },
  {
    slug: "sedition-pin-set",
    name: "SEDITION LIMITED PIN SET",
    category: "accessories",
    collections: ["drop-001", "limited", "accessories"],
    axes: ["format"],
    description: { fr: "Ensemble de pins.", en: "Pin set.", es: "Set de pines." },
    rows: [{ style: "PIN SET" }],
  },
  {
    slug: "sedition-patch-set",
    name: "SEDITION ARTIST PATCH SET",
    category: "accessories",
    collections: ["drop-001", "accessories"],
    axes: ["format"],
    description: { fr: "Ensemble d'écussons.", en: "Patch set.", es: "Set de parches." },
    rows: [{ style: "PATCH SET" }],
  },
  {
    slug: "sedition-laptop-sleeve",
    name: "SEDITION LAPTOP SLEEVE",
    category: "accessories",
    collections: ["drop-001", "accessories"],
    axes: ["dimension"],
    description: { fr: "Housse d'ordinateur.", en: "Laptop sleeve.", es: "Funda para portátil." },
    rows: [{ style: '13"' }, { style: '15"' }, { style: '16"' }],
  },
  {
    slug: "sedition-crossbody-tour-bag",
    name: "SEDITION CROSSBODY TOUR BAG",
    category: "tour",
    collections: ["drop-001", "tour", "accessories"],
    axes: ["color"],
    description: {
      fr: "Sac bandoulière de tournée.",
      en: "Crossbody tour bag.",
      es: "Bolso bandolera de gira.",
    },
    rows: [{ color: "BLACK" }, { color: "OLIVE" }],
  },
];

export const merchProducts: MerchProduct[] = drafts.map(build);

/* -------------------------------- Helpers -------------------------------- */

export function productBySlug(slug: string) {
  return merchProducts.find((p) => p.slug === slug);
}

export function variantById(product: MerchProduct, id: string) {
  return product.variants.find((v) => v.id === id);
}

export function optionsFor(product: MerchProduct, axis: "size" | "color" | "style") {
  const seen: string[] = [];
  for (const v of product.variants) {
    const value = v[axis];
    if (value && !seen.includes(value)) seen.push(value);
  }
  return seen;
}

export function findVariant(
  product: MerchProduct,
  sel: { size?: string | null; color?: string | null; style?: string | null },
) {
  return product.variants.find(
    (v) =>
      (sel.size === undefined || v.size === (sel.size ?? null)) &&
      (sel.color === undefined || v.color === (sel.color ?? null)) &&
      (sel.style === undefined || v.style === (sel.style ?? null)),
  );
}

export function variantLabel(v: MerchVariant) {
  return [v.style, v.size, v.color].filter(Boolean).join(" · ") || "—";
}

export function productsInCollection(id: CollectionId) {
  return merchProducts.filter((p) => p.collections.includes(id));
}

export function productsInCategory(id: CategoryId) {
  return merchProducts.filter((p) => p.category === id);
}

/** Preview products are visible in the editor/preview build only. */
export const PREVIEW_MODE =
  import.meta.env.DEV || import.meta.env["VITE_SHOW_PREVIEW_PRODUCTS"] === "true";

export function publicProducts() {
  return merchProducts.filter((p) => p.status === "live" || (p.is_demo && PREVIEW_MODE));
}
