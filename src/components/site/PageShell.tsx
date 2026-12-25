import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

export function PageShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  const { t } = useLang();
  return (
    <div className="min-h-screen">
      <header className="stage-glow film-grain border-b border-border px-4 pb-14 pt-32 lg:px-8 lg:pb-20 lg:pt-44">
        <div className="mx-auto max-w-[1600px]">
          {eyebrow && <p className="eyebrow text-primary">{eyebrow}</p>}
          <h1 className="display mt-4 text-[clamp(2.75rem,10vw,8rem)]">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-base text-muted-foreground">{intro}</p>}
        </div>
      </header>
      <div className="mx-auto max-w-[1600px] px-4 py-14 lg:px-8 lg:py-20">
        {children ?? (
          <div className="border border-dashed border-border p-10 text-center">
            <p className="eyebrow text-amber">{t("coming_soon")}</p>
            <p className="mt-3 text-sm text-muted-foreground">{t("in_preparation")}</p>
            <Link
              to="/"
              className="eyebrow mt-6 inline-block text-primary underline underline-offset-4"
            >
              {t("back_home")}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
