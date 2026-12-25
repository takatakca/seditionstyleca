import type { Localized } from "@/lib/i18n";
import type { CategoryId, MerchProduct } from "@/lib/merch";

import imgTeeFront from "@/assets/merch-tee.jpg";
import imgTeeBack from "@/assets/merch-tee-back.jpg";
import imgHoodieFront from "@/assets/merch-hoodie.jpg";
import imgHoodieDetail from "@/assets/merch-hoodie-detail.jpg";
import imgCap from "@/assets/merch-cap.jpg";
import imgCd from "@/assets/merch-music.jpg";
import imgVinyl from "@/assets/merch-vinyl.jpg";
import imgCassette from "@/assets/merch-cassette.jpg";
import imgPoster from "@/assets/merch-poster.jpg";
import imgAccessories from "@/assets/merch-accessories.jpg";

/* --------------------------------------------------------------------------
 *  SEDITION DROP 001 — product media layer
 *
 *  Media is attached through this module (a stand-in for the media_assets /
 *  product_images tables) so components never hardcode an asset. Each entry
 *  carries a role, a sort order and localized alt text.
 * ----------------------------------------------------------------------- */

export type MediaRole = "front" | "back" | "detail" | "packaging" | "presentation" | "editorial";

export type ProductMedia = {
  id: string;
  url: string;
  role: MediaRole;
  sort_order: number;
  alt: Localized;
};

const alt = (en: string, fr: string, es: string): Localized => ({ en, fr, es });

type Shot = { url: string; role: MediaRole; alt: Localized };

const SETS: Record<CategoryId, Shot[]> = {
  tees: [
    {
      url: imgTeeFront,
      role: "front",
      alt: alt("Front of the tee", "Devant du t-shirt", "Frente de la camiseta"),
    },
    {
      url: imgTeeBack,
      role: "back",
      alt: alt("Back of the tee", "Dos du t-shirt", "Espalda de la camiseta"),
    },
    {
      url: imgHoodieDetail,
      role: "detail",
      alt: alt("Fabric detail", "Détail du tissu", "Detalle del tejido"),
    },
  ],
  hoodies: [
    {
      url: imgHoodieFront,
      role: "front",
      alt: alt("Front of the hoodie", "Devant du hoodie", "Frente del hoodie"),
    },
    { url: imgTeeBack, role: "back", alt: alt("Back panel", "Panneau arrière", "Panel trasero") },
    {
      url: imgHoodieDetail,
      role: "detail",
      alt: alt("Embroidery detail", "Détail de broderie", "Detalle del bordado"),
    },
  ],
  headwear: [
    {
      url: imgCap,
      role: "front",
      alt: alt("Front of the cap", "Devant de la casquette", "Frente de la gorra"),
    },
    {
      url: imgHoodieDetail,
      role: "detail",
      alt: alt("Logo detail", "Détail du logo", "Detalle del logo"),
    },
  ],
  music: [
    {
      url: imgCd,
      role: "packaging",
      alt: alt("CD case and disc", "Boîtier CD et disque", "Caja de CD y disco"),
    },
    {
      url: imgVinyl,
      role: "presentation",
      alt: alt("Vinyl presentation", "Présentation vinyle", "Presentación en vinilo"),
    },
    {
      url: imgCassette,
      role: "detail",
      alt: alt("Cassette and case", "Cassette et boîtier", "Casete y caja"),
    },
  ],
  posters: [
    {
      url: imgPoster,
      role: "presentation",
      alt: alt("Poster on the wall", "Affiche au mur", "Cartel en la pared"),
    },
  ],
  accessories: [
    {
      url: imgAccessories,
      role: "editorial",
      alt: alt("Accessories still life", "Nature morte accessoires", "Bodegón de accesorios"),
    },
  ],
  limited: [
    {
      url: imgHoodieFront,
      role: "front",
      alt: alt("Limited piece", "Pièce limitée", "Pieza limitada"),
    },
    {
      url: imgHoodieDetail,
      role: "detail",
      alt: alt("Construction detail", "Détail de construction", "Detalle de construcción"),
    },
  ],
  tour: [
    {
      url: imgAccessories,
      role: "editorial",
      alt: alt("Tour goods", "Articles de tournée", "Artículos de gira"),
    },
    {
      url: imgPoster,
      role: "presentation",
      alt: alt("Tour print", "Impression de tournée", "Impresión de gira"),
    },
  ],
};

/** Media for a product, primary first. */
export function productMedia(product: MerchProduct): ProductMedia[] {
  const shots = SETS[product.category] ?? SETS.accessories;
  return shots.map((s, i) => ({
    id: `${product.id}-m${i + 1}`,
    url: s.url,
    role: s.role,
    sort_order: i,
    alt: {
      en: `${product.name} — ${s.alt.en}`,
      fr: `${product.name} — ${s.alt.fr}`,
      es: `${product.name} — ${s.alt.es}`,
    },
  }));
}

export function primaryMedia(product: MerchProduct): ProductMedia | undefined {
  return productMedia(product)[0];
}
