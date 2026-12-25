import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { merchProducts, variantById, type MerchProduct, type MerchVariant } from "@/lib/merch";

/* --------------------------------------------------------------------------
 *  Bag state
 *
 *  A bag line stores ONLY identifiers and quantity — never a price. Price,
 *  availability and demo/live status are always resolved from the catalogue
 *  (and later, server-side before any checkout is created).
 * ----------------------------------------------------------------------- */

export type CartLine = { product_id: string; variant_id: string; quantity: number };

export type ResolvedLine = CartLine & {
  key: string;
  product: MerchProduct;
  variant: MerchVariant;
  /** Resolved from the catalogue, never from stored client data. */
  unit_price: number | null;
  is_demo: boolean;
};

const STORAGE_KEY = "sedition.bag.v1";
const MAX_QTY = 10;

type Ctx = {
  lines: CartLine[];
  items: ResolvedLine[];
  count: number;
  subtotal: number | null;
  hasDemoItems: boolean;
  add: (productId: string, variantId: string, quantity?: number) => void;
  setQuantity: (productId: string, variantId: string, quantity: number) => void;
  remove: (productId: string, variantId: string) => void;
  clear: () => void;
};

const CartContext = createContext<Ctx | null>(null);

function read(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (l): l is CartLine =>
          !!l &&
          typeof (l as CartLine).product_id === "string" &&
          typeof (l as CartLine).variant_id === "string" &&
          Number.isFinite((l as CartLine).quantity),
      )
      .map((l) => ({ ...l, quantity: Math.min(MAX_QTY, Math.max(1, Math.round(l.quantity))) }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Guest bag persists locally. Authenticated sync will replay these same
  // lines to the server once accounts land — the shape is already server-safe.
  useEffect(() => {
    setLines(read());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* storage unavailable — the bag simply stays in memory */
    }
  }, [lines, hydrated]);

  const add = useCallback((product_id: string, variant_id: string, quantity = 1) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.product_id === product_id && l.variant_id === variant_id);
      if (i === -1)
        return [...prev, { product_id, variant_id, quantity: Math.min(MAX_QTY, quantity) }];
      const next = [...prev];
      next[i] = { ...next[i]!, quantity: Math.min(MAX_QTY, next[i]!.quantity + quantity) };
      return next;
    });
  }, []);

  const setQuantity = useCallback((product_id: string, variant_id: string, quantity: number) => {
    setLines((prev) =>
      quantity <= 0
        ? prev.filter((l) => !(l.product_id === product_id && l.variant_id === variant_id))
        : prev.map((l) =>
            l.product_id === product_id && l.variant_id === variant_id
              ? { ...l, quantity: Math.min(MAX_QTY, quantity) }
              : l,
          ),
    );
  }, []);

  const remove = useCallback((product_id: string, variant_id: string) => {
    setLines((prev) =>
      prev.filter((l) => !(l.product_id === product_id && l.variant_id === variant_id)),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const items = useMemo<ResolvedLine[]>(
    () =>
      lines.flatMap((l) => {
        const product = merchProducts.find((p) => p.id === l.product_id);
        if (!product) return [];
        const variant = variantById(product, l.variant_id);
        if (!variant) return [];
        return [
          {
            ...l,
            key: `${l.product_id}:${l.variant_id}`,
            product,
            variant,
            unit_price: variant.price ?? product.price,
            is_demo: product.is_demo,
          },
        ];
      }),
    [lines],
  );

  const value = useMemo<Ctx>(() => {
    const priced = items.filter((i) => i.unit_price !== null);
    return {
      lines,
      items,
      count: items.reduce((s, i) => s + i.quantity, 0),
      subtotal:
        priced.length === items.length && items.length > 0
          ? priced.reduce((s, i) => s + (i.unit_price ?? 0) * i.quantity, 0)
          : null,
      hasDemoItems: items.some((i) => i.is_demo),
      add,
      setQuantity,
      remove,
      clear,
    };
  }, [lines, items, add, setQuantity, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
