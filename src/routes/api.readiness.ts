import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/readiness")({
  server: {
    handlers: {
      GET: async () => {
        const headers = {
          "Cache-Control": "no-store",
          "Content-Type": "application/json; charset=utf-8",
        };

        const hasDatabaseOrigin = Boolean(process.env["SUPABASE_URL"]);
        const hasServiceCredential = Boolean(process.env["SUPABASE_SERVICE_ROLE_KEY"]);

        if (!hasDatabaseOrigin || !hasServiceCredential) {
          const missing = [
            ...(!hasDatabaseOrigin ? ["SUPABASE_URL"] : []),
            ...(!hasServiceCredential ? ["SUPABASE_SERVICE_ROLE_KEY"] : []),
          ];
          return new Response(
            JSON.stringify({
              service: "sedition-music",
              ready: false,
              database: "not_configured",
              missing,
            }),
            { status: 503, headers },
          );
        }

        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { data, error } = await supabaseAdmin
            .from("brands")
            .select("id")
            .eq("slug", "sedition-music")
            .limit(1)
            .maybeSingle();

          if (error) {
            return new Response(
              JSON.stringify({
                service: "sedition-music",
                ready: false,
                database: "unavailable",
              }),
              { status: 503, headers },
            );
          }

          if (!data) {
            return new Response(
              JSON.stringify({
                service: "sedition-music",
                ready: false,
                database: "brand_missing",
              }),
              { status: 503, headers },
            );
          }

          return new Response(
            JSON.stringify({
              service: "sedition-music",
              ready: true,
              database: "ok",
            }),
            { status: 200, headers },
          );
        } catch {
          return new Response(
            JSON.stringify({
              service: "sedition-music",
              ready: false,
              database: "unavailable",
            }),
            { status: 503, headers },
          );
        }
      },
    },
  },
});
