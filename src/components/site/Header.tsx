import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Search, ShoppingBag, User } from "lucide-react";
import { useLang, LANGS, type Lang } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { INSTAGRAM_URL, YOUTUBE_URL } from "@/lib/content";
import { cn } from "@/lib/utils";

const primaryNav = [
  { to: "/music", key: "nav_music" },
  { to: "/videos", key: "nav_videos" },
  { to: "/tour", key: "nav_tour" },
  { to: "/shop", key: "nav_shop" },
  { to: "/impact", key: "nav_impact" },
  { to: "/story", key: "nav_story" },
] as const;

const secondaryNav = [
  { to: "/journal", key: "nav_journal" },
  { to: "/gallery", key: "nav_gallery" },
  { to: "/membership", key: "nav_membership" },
  { to: "/account", key: "nav_account" },
  { to: "/contact", key: "nav_contact" },
] as const;

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={cn("display leading-[0.78] tracking-tight", className)}
      aria-label="SEDITION MUSIC"
    >
      <span className="block">Sedition</span>
      <span className="block text-primary">Music</span>
    </Link>
  );
}

function LangSwitch({ compact }: { compact?: boolean }) {
  const { lang, setLang } = useLang();
  return (
    <div
      className={cn("flex items-center gap-1", compact && "gap-2")}
      role="group"
      aria-label="Language"
    >
      {LANGS.map((l: Lang) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            "eyebrow rounded-sm px-1.5 py-1 transition-colors",
            lang === l
              ? "text-primary underline underline-offset-4"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useLang();
  const { count: cartCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-border bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto grid max-w-[1600px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
          <Wordmark className="text-lg sm:text-xl" />

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {primaryNav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="eyebrow text-foreground/80 transition-colors hover:text-primary"
                activeProps={{ className: "text-primary" }}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <Link
              to="/search"
              className="hidden size-11 items-center justify-center text-foreground/80 hover:text-primary lg:inline-flex"
              aria-label={t("search")}
            >
              <Search className="size-4" />
            </Link>
            <div className="hidden lg:block">
              <LangSwitch />
            </div>
            <Link
              to="/account"
              className="hidden size-11 items-center justify-center text-foreground/80 hover:text-primary lg:inline-flex"
              aria-label={t("nav_account")}
            >
              <User className="size-4" />
            </Link>
            <Link
              to="/cart"
              className="relative inline-flex size-11 items-center justify-center text-foreground/80 hover:text-primary"
              aria-label={`${t("cart")}${cartCount ? ` (${cartCount})` : ""}`}
            >
              <ShoppingBag className="size-4" />
              {cartCount > 0 && (
                <span className="absolute right-1 top-1 flex min-w-4 items-center justify-center bg-primary px-1 text-[10px] font-semibold leading-4 text-primary-foreground">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link
              to="/tour"
              className="eyebrow hidden bg-primary px-4 py-3 text-primary-foreground transition-colors hover:bg-amber sm:inline-flex"
            >
              {t("tickets")}
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex size-11 items-center justify-center text-foreground lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-background film-grain lg:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            <Wordmark className="text-lg" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex size-11 items-center justify-center"
              aria-label="Close menu"
            >
              <X className="size-6" />
            </button>
          </div>
          <nav
            className="flex-1 overflow-y-auto px-4 pb-10"
            aria-label="Mobile"
            onClick={() => setOpen(false)}
          >
            {primaryNav.map((item, i) => (
              <Link
                key={item.to}
                to={item.to}
                className="display flex items-baseline gap-4 border-b border-border py-3 text-[clamp(2.5rem,13vw,4.5rem)] leading-[0.9] text-foreground transition-colors hover:text-primary"
              >
                <span className="eyebrow text-[0.5rem] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {t(item.key)}
              </Link>
            ))}
            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3">
              {secondaryNav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-sm text-foreground/70 hover:text-primary"
                >
                  {t(item.key)}
                </Link>
              ))}
            </div>
            <div className="mt-10 flex gap-6 border-t border-border pt-6">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="eyebrow text-foreground/85"
              >
                Instagram ↗
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noreferrer"
                className="eyebrow text-foreground/85"
              >
                YouTube ↗
              </a>
            </div>
          </nav>
          <div className="flex items-center justify-between border-t border-border px-4 py-4">
            <LangSwitch compact />
            <Link
              to="/tour"
              onClick={() => setOpen(false)}
              className="eyebrow bg-primary px-5 py-3 text-primary-foreground"
            >
              {t("tickets")}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
