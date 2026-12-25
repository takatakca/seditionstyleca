import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const merch = readFileSync(join(root, "src", "lib", "merch.ts"), "utf8");
const cart = readFileSync(join(root, "src", "routes", "cart.tsx"), "utf8");
const checkout = readFileSync(join(root, "src", "routes", "checkout.tsx"), "utf8");

function requireText(source, needle, label) {
  if (!source.includes(needle)) {
    throw new Error(`Missing commerce fail-closed guard: ${label}`);
  }
}

requireText(merch, "price: null,", "preview products have no product price");
requireText(merch, "is_demo: true,", "preview products remain demo-only");
requireText(merch, 'status: "preview",', "preview products remain preview-only");
requireText(merch, "inventory_quantity: null,", "preview variants have no inventory claim");
requireText(
  merch,
  'p.status === "live" || (p.is_demo && PREVIEW_MODE)',
  "production catalogue excludes preview products unless preview mode is explicitly enabled",
);

requireText(
  cart,
  "hasDemoItems || subtotal === null ?",
  "cart blocks checkout for demo or unpriced items",
);
requireText(cart, "Paiement bientôt disponible", "cart communicates checkout hold");

if (!/<button\s+type="button"\s+disabled\b/.test(checkout)) {
  throw new Error("Missing commerce fail-closed guard: checkout payment control stays disabled");
}
requireText(checkout, "Secure payment opens soon.", "checkout communicates payment hold");

for (const [name, source] of [
  ["cart", cart],
  ["checkout", checkout],
]) {
  for (const forbidden of [
    "stripe",
    "payment_intent",
    "checkout.sessions",
    "createCheckoutSession",
  ]) {
    if (source.toLowerCase().includes(forbidden.toLowerCase())) {
      throw new Error(`Unexpected payment integration token in ${name}: ${forbidden}`);
    }
  }
}

console.log(
  JSON.stringify({
    previewCatalogueGuard: true,
    cartCheckoutGuard: true,
    paymentButtonDisabled: true,
    directPaymentIntegrationTokens: 0,
    status: "COMMERCE_SURFACE_FAIL_CLOSED_OK",
  }),
);
