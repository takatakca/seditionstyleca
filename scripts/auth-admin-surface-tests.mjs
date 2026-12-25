import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const routesDir = join(root, "src", "routes");

const routeNames = readdirSync(routesDir)
  .filter(
    (name) =>
      name === "login.tsx" ||
      name === "signup.tsx" ||
      name === "account.tsx" ||
      name === "staff.check-in.tsx" ||
      name.startsWith("admin.") ||
      name.startsWith("dashboard."),
  )
  .sort();

if (routeNames.length === 0) {
  throw new Error("No auth/admin routes found to certify");
}

const forbidden = [
  /@supabase\/supabase-js/i,
  /supabase\.auth/i,
  /signInWithPassword/i,
  /signInWithOAuth/i,
  /signUp\s*\(/i,
  /getSession\s*\(/i,
  /getUser\s*\(/i,
  /onAuthStateChange/i,
  /type\s*=\s*["']password["']/i,
  /<form\b/i,
];

for (const name of routeNames) {
  const source = readFileSync(join(routesDir, name), "utf8");

  if (!source.includes('import { PageShell } from "@/components/site/PageShell"')) {
    throw new Error(`${name}: must remain a PageShell placeholder until auth/admin certification`);
  }

  if (!/<PageShell\b/.test(source)) {
    throw new Error(`${name}: PageShell render missing`);
  }

  for (const pattern of forbidden) {
    if (pattern.test(source)) {
      throw new Error(`${name}: operational auth/admin token found: ${pattern}`);
    }
  }
}

console.log(
  JSON.stringify({
    status: "AUTH_ADMIN_SURFACE_FAIL_CLOSED_OK",
    routes_checked: routeNames.length,
    routes: routeNames,
  }),
);
