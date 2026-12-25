import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const content = readFileSync(join(root, "src", "lib", "content.ts"), "utf8");
const tour = readFileSync(join(root, "src", "routes", "tour.$slug.tsx"), "utf8");
const adminTickets = readFileSync(join(root, "src", "routes", "admin.tickets.tsx"), "utf8");
const dashboardTickets = readFileSync(join(root, "src", "routes", "dashboard.tickets.tsx"), "utf8");

function requireText(source, needle, label) {
  if (!source.includes(needle)) {
    throw new Error(`Missing ticketing fail-closed guard: ${label}`);
  }
}

const ticketAssignments = [...content.matchAll(/ticket_url:\s*([^,\n]+),/g)].map((m) =>
  m[1].trim(),
);
if (ticketAssignments.length === 0) {
  throw new Error("No static ticket_url assignments found");
}
for (const value of ticketAssignments) {
  if (value !== "null") {
    throw new Error(
      `Static ticket_url must remain null until ticketing is certified, found: ${value}`,
    );
  }
}

requireText(tour, 'parsed.protocol === "https:"', "external ticket URLs are HTTPS-only");
requireText(
  tour,
  "const ticketHref = safeTicketHref(event.ticket_url);",
  "event link uses sanitized ticket URL",
);
requireText(tour, 'target="_blank"', "external ticket link opens outside the app");
requireText(tour, 'rel="noopener noreferrer"', "external ticket link is opener-safe");

requireText(
  adminTickets,
  'from "@/components/site/PageShell"',
  "admin ticket route remains placeholder",
);
requireText(adminTickets, 'title="Admin / Tickets"', "admin ticket placeholder identity");
requireText(
  dashboardTickets,
  'from "@/components/site/PageShell"',
  "dashboard ticket route remains placeholder",
);
requireText(
  dashboardTickets,
  'title="Dashboard / Tickets"',
  "dashboard ticket placeholder identity",
);

const routeFiles = readdirSync(join(root, "src", "routes"));
const scannerRoutes = routeFiles.filter((name) => /(?:ticket.*scan|scan.*ticket|qr)/i.test(name));
if (scannerRoutes.length > 0) {
  throw new Error(`Uncertified ticket scanner/QR route detected: ${scannerRoutes.join(", ")}`);
}

for (const forbidden of [
  "/api/tickets",
  "createTicket",
  "issueTicket",
  "validateTicket",
  "redeemTicket",
]) {
  if (tour.includes(forbidden)) {
    throw new Error(
      `Public tour route unexpectedly contains ticket issuance/validation token: ${forbidden}`,
    );
  }
}

console.log(
  JSON.stringify({
    staticTicketUrls: ticketAssignments.length,
    staticTicketUrlsAllNull: true,
    externalTicketLinksHttpsOnly: true,
    adminTicketRoutePlaceholder: true,
    dashboardTicketRoutePlaceholder: true,
    scannerRoutes: scannerRoutes.length,
    status: "TICKETING_SURFACE_FAIL_CLOSED_OK",
  }),
);
