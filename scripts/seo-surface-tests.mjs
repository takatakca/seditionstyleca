import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const routesDir = join(root, "src", "routes");
const robots = readFileSync(join(root, "public", "robots.txt"), "utf8");
const sitemap = readFileSync(join(root, "public", "sitemap.xml"), "utf8");
const server = readFileSync(join(root, "src", "server.ts"), "utf8");

const blockedPrefixes = [
  "/admin",
  "/dashboard",
  "/staff",
  "/login",
  "/signup",
  "/account",
  "/forgot-password",
  "/search",
];

function routePathFromFile(file) {
  const stem = file.replace(/\.tsx$/, "").replace(/\.index$/, "");
  return "/" + stem.split(".").join("/");
}

function isCovered(path) {
  return blockedPrefixes.some(
    (prefix) => path === prefix || path.startsWith(prefix + "/"),
  );
}

const placeholderPaths = readdirSync(routesDir)
  .filter((file) => file.endsWith(".tsx"))
  .filter((file) =>
    readFileSync(join(routesDir, file), "utf8").includes("PageShell"),
  )
  .map(routePathFromFile)
  .sort();

if (placeholderPaths.length === 0) {
  throw new Error("Expected at least one PageShell placeholder route.");
}

const uncovered = placeholderPaths.filter((path) => !isCovered(path));
if (uncovered.length) {
  throw new Error(
    "PageShell routes missing from crawl guard: " + uncovered.join(", "),
  );
}

const serverPrefixBlock = server.match(
  /const PLACEHOLDER_NOINDEX_PREFIXES = \[([\s\S]*?)\] as const;/,
);
if (!serverPrefixBlock) {
  throw new Error("Server placeholder noindex prefix list is missing.");
}

const serverPrefixes = [...serverPrefixBlock[1].matchAll(/"([^"]+)"/g)].map(
  (match) => match[1],
);

const transactionalNoindexPaths = ["/cart", "/checkout"];
for (const path of transactionalNoindexPaths) {
  if (!server.includes(`"${path}"`)) {
    throw new Error(`Server transactional noindex path missing: ${path}`);
  }
}

if (JSON.stringify(serverPrefixes) !== JSON.stringify(blockedPrefixes)) {
  throw new Error(
    "Server noindex prefixes drifted from SEO blocked prefixes: " +
      JSON.stringify(serverPrefixes),
  );
}

if (
  !server.includes(
    'const PLACEHOLDER_ROBOTS_HEADER = "noindex, nofollow, noarchive"',
  ) ||
  !server.includes('headers.set("x-robots-tag", PLACEHOLDER_ROBOTS_HEADER)')
) {
  throw new Error("Server X-Robots-Tag guard is missing or changed.");
}

const robotBlocks = robots
  .trim()
  .split(/\n\s*\n/)
  .filter((block) => /^User-agent:/m.test(block));

for (const block of robotBlocks) {
  const agent = block.match(/^User-agent:\s*(.+)$/m)?.[1] ?? "unknown";
  for (const prefix of blockedPrefixes) {
    if (!block.includes(`Disallow: ${prefix}`)) {
      throw new Error(
        `robots.txt group ${agent} does not disallow ${prefix}`,
      );
    }
  }
}

if (!robots.includes("Sitemap: https://seditionstyle.ca/sitemap.xml")) {
  throw new Error("robots.txt is missing the canonical sitemap declaration.");
}

const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => match[1],
);

if (locs.length === 0) {
  throw new Error("sitemap.xml contains no URLs.");
}

const duplicates = locs.filter((url, index) => locs.indexOf(url) !== index);
if (duplicates.length) {
  throw new Error(
    "Duplicate sitemap URLs: " + [...new Set(duplicates)].join(", "),
  );
}

for (const loc of locs) {
  const url = new URL(loc);
  if (url.origin !== "https://seditionstyle.ca") {
    throw new Error("Non-canonical sitemap origin: " + loc);
  }
  if (isCovered(url.pathname)) {
    throw new Error("Placeholder/private route leaked into sitemap: " + loc);
  }
}

console.log(
  JSON.stringify({
    placeholderRoutes: placeholderPaths.length,
    blockedPrefixes: blockedPrefixes.length,
    robotGroups: robotBlocks.length,
    sitemapUrls: locs.length,
    serverNoindexPrefixes: serverPrefixes.length,
    transactionalNoindexPaths: transactionalNoindexPaths.length,
    status: "SEO_SURFACE_OK",
  }),
);
