import { useState } from "react";
import { X } from "lucide-react";
import { activeLinks, PLATFORM_LABEL, type Release } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Typographic sleeve used until real artwork is uploaded. Never invents artwork. */
export function Sleeve({ release, className }: { release: Release; className?: string }) {
  if (release.artwork_url) {
    return (
      <img
        src={release.artwork_url}
        alt={`${release.title} — cover`}
        loading="lazy"
        className={cn("aspect-square w-full object-cover", className)}
      />
    );
  }
  return (
    <div
      className={cn(
        "stage-glow film-grain relative flex aspect-square w-full flex-col justify-between overflow-hidden border border-border bg-surface p-5",
        className,
      )}
      role="img"
      aria-label={`${release.title} — placeholder sleeve`}
    >
      <span className="eyebrow text-primary">Sedition</span>
      <span className="display break-words text-[clamp(1.15rem,2.6vw,2.5rem)] text-foreground">{release.title}</span>
      <span className="eyebrow text-muted-foreground">
        {release.featuring ? `feat. ${release.featuring}` : release.genre}
      </span>
    </div>
  );
}

export function ListenButton({
  release,
  className,
  label,
}: {
  release: Release;
  className?: string;
  label?: string;
}) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const links = activeLinks(release);

  if (links.length === 0) {
    // No invented URLs: send fans to the release page instead of nowhere.
    return (
      <a href={`/music/${release.slug}`} className={className} title={t("no_links")}>
        {label ?? t("listen")}
      </a>
    );
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {label ?? t("listen")}
      </button>
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-background/85 p-0 backdrop-blur-xl sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={t("listen_on")}
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md border border-border bg-card p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow text-primary">{t("listen_on")}</p>
                <p className="display mt-2 text-3xl">{release.title}</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="p-2">
                <X className="size-5" />
              </button>
            </div>
            <ul className="mt-6 space-y-2">
              {links.map((l) => (
                <li key={l.platform}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between border border-border px-4 py-3 text-sm transition-colors hover:border-primary hover:text-primary"
                  >
                    {PLATFORM_LABEL[l.platform]}
                    <span aria-hidden>↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
