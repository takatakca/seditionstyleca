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
        "relative flex aspect-square w-full flex-col justify-between overflow-hidden bg-surface p-5",
        className,
      )}
      role="img"
      aria-label={`${release.title} — typographic sleeve`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-6 -bottom-10 display text-[9rem] leading-none text-foreground/[0.06]"
      >
        SM
      </span>
      <span className="eyebrow relative text-primary">Sedition</span>
      <span className="display relative break-words text-[clamp(1.15rem,2.6vw,2.5rem)] text-foreground">
        {release.title}
      </span>
      <span className="eyebrow relative text-muted-foreground">
        {release.featuring ? `feat. ${release.featuring}` : release.genre}
      </span>
    </div>
  );
}

/** Physical disc visual — a CD edge peeking out from behind a sleeve. */
export function Disc({ className, spin = false }: { className?: string; spin?: boolean }) {
  return (
    <div className={cn("relative aspect-square", className)} aria-hidden>
      <div className={cn("disc size-full", spin && "animate-spin-slow")} />
      <div className="absolute inset-[38%] rounded-full bg-background" />
      <div className="absolute inset-[46%] rounded-full bg-surface" />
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
          className="fixed inset-0 z-[70] flex items-end justify-center bg-background/92 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label={t("listen_on")}
          onClick={() => setOpen(false)}
        >
          {/* Record-store counter sheet — full-bleed on mobile, no rounded SaaS modal. */}
          <div
            className="film-grain relative w-full max-w-xl border-t border-border bg-background px-6 pt-8 pb-10 sm:border"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground"
            >
              <X className="size-5" />
            </button>
            <p className="eyebrow text-primary">{t("listen_on")}</p>
            <p className="display mt-2 text-[clamp(2.5rem,9vw,4.5rem)]">{release.title}</p>
            <ul className="mt-8">
              {links.map((l, i) => (
                <li key={l.platform}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-baseline justify-between border-t border-border py-4 last:border-b"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="eyebrow text-muted-foreground">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="display text-2xl transition-colors group-hover:text-primary">
                        {PLATFORM_LABEL[l.platform]}
                      </span>
                    </span>
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">
                      ↗
                    </span>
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
