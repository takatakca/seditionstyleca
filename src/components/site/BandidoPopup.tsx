import { useEffect, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { useLang, LANGS, type Lang, type Localized } from "@/lib/i18n";
import { subscribeBandido } from "@/lib/takatak/bandido.functions";
import { cn } from "@/lib/utils";

/**
 * BANDIDO launch popup — Sédition (FLA × GLD), out 15.12.2026.
 *
 * Shows once on landing (site-wide, mounted in the root route) until the
 * visitor either signs up or dismisses it; both are remembered in
 * localStorage so it never nags on every page.
 *
 * Email capture is server-side: the address goes to the TAKATAK identity
 * service (master person + brand consent) and to newsletter_subscriptions
 * via the subscribeBandido server function. localStorage only remembers
 * that this visitor already signed up — it is no longer the record.
 */

const DISMISSED_KEY = "sedition.bandido.dismissed";
const SIGNUP_KEY = "sedition.bandido.signup";

const LANG_NAMES: Record<Lang, string> = {
  fr: "Français",
  en: "English",
  es: "Español",
};

const copy = {
  kicker: {
    fr: "Nouvelle sortie",
    en: "New release",
    es: "Nuevo lanzamiento",
  },
  tagline: {
    fr: "Deux cultures. Deux artistes. Une seule énergie.",
    en: "Two cultures. Two artists. One energy.",
    es: "Dos culturas. Dos artistas. Una sola energía.",
  },
  cultures: {
    fr: "CUBA × QUÉBEC",
    en: "CUBA × QUÉBEC",
    es: "CUBA × QUÉBEC",
  },
  releaseDate: {
    fr: "Sortie le 15.12.2026",
    en: "Out 15.12.2026",
    es: "Disponible el 15.12.2026",
  },
  follow: {
    fr: "Suis la sortie de BANDIDO : laisse ton courriel et on t'envoie le lien dès qu'elle sort.",
    en: "Follow the BANDIDO release: drop your email and we'll send you the link the moment it's out.",
    es: "Sigue el lanzamiento de BANDIDO: deja tu correo y te enviamos el enlace en cuanto salga.",
  },
  done: {
    fr: "C'est noté ! On t'envoie le lien de BANDIDO dès la sortie, le 15.12.2026.",
    en: "You're in! We'll send you the BANDIDO link the moment it's out, on 15.12.2026.",
    es: "¡Ya estás dentro! Te enviamos el enlace de BANDIDO en cuanto salga, el 15.12.2026.",
  },
  sending: {
    fr: "Envoi…",
    en: "Sending…",
    es: "Enviando…",
  },
  failed: {
    fr: "Oups — l'inscription n'a pas passé. Vérifie ta connexion et réessaie.",
    en: "Oops — the signup didn't go through. Check your connection and try again.",
    es: "Ups — el registro no pasó. Revisa tu conexión e inténtalo de nuevo.",
  },
  close: {
    fr: "Fermer",
    en: "Close",
    es: "Cerrar",
  },
} satisfies Record<string, Localized>;

export function BandidoPopup() {
  const { lang, setLang, t, tr } = useLang();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const attempt = useRef<{ email: string; lang: Lang; requestId: string } | null>(null);
  const inFlight = useRef(false);

  // Decide once on landing: never show again after a signup or a dismissal.
  useEffect(() => {
    try {
      if (window.localStorage.getItem(SIGNUP_KEY) || window.localStorage.getItem(DISMISSED_KEY)) {
        return;
      }
    } catch {
      // Storage unavailable (private mode): still show the popup once.
    }
    const timer = window.setTimeout(() => setOpen(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  const close = () => {
    try {
      window.localStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // Nothing to persist; the popup still closes for this visit.
    }
    setOpen(false);
  };

  // Escape closes; body scroll is locked while the popup is up.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setSending(true);
    setFailed(false);
    try {
      const normalized = email.trim().toLowerCase();
      // Keep the same key when retrying the same payload; never persist the address or key.
      if (attempt.current?.email !== normalized || attempt.current?.lang !== lang) {
        attempt.current = { email: normalized, lang, requestId: window.crypto.randomUUID() };
      }
      await subscribeBandido({
        data: { email: normalized, lang, consent: true, requestId: attempt.current.requestId },
      });
    } catch {
      // Server capture failed: keep the popup open and say so — never
      // confirm a signup that was not recorded.
      inFlight.current = false;
      setSending(false);
      setFailed(true);
      return;
    }
    try {
      window.localStorage.setItem(SIGNUP_KEY, "1");
    } catch {
      // Storage unavailable: the signup is recorded server-side regardless.
    }
    attempt.current = null;
    inFlight.current = false;
    setEmail("");
    setSending(false);
    setDone(true);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="BANDIDO — 15.12.2026"
    >
      <button
        type="button"
        aria-label={tr(copy.close)}
        onClick={close}
        className="absolute inset-0 h-full w-full cursor-default bg-black/80 backdrop-blur-sm"
      />

      <div className="film-grain stage-glow relative max-h-[92dvh] w-[min(94vw,26rem)] overflow-y-auto rounded-md border border-border bg-popover shadow-[0_40px_80px_-40px_oklch(0_0_0/90%)]">
        {/* Close */}
        <button
          type="button"
          onClick={close}
          aria-label={tr(copy.close)}
          className="absolute top-3 right-3 z-10 flex size-8 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80 hover:text-primary"
        >
          <X className="size-4" strokeWidth={2.5} />
        </button>

        {/* Teaser video — vertical 9:16, cropped as a cinematic banner */}
        <div className="relative">
          <video
            src="/videos/bandido-teaser.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="BANDIDO — teaser"
            className="h-[36dvh] w-full object-cover"
          />
          <div className="scrim pointer-events-none absolute inset-0" />
          <div className="absolute right-4 bottom-3 left-4">
            <p className="eyebrow text-primary">{tr(copy.kicker)}</p>
            <p className="display mt-1 text-[clamp(2.75rem,14vw,4.5rem)] leading-[0.82] text-white">
              BANDIDO
            </p>
          </div>
        </div>

        <div className="px-5 pt-4 pb-6 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="eyebrow text-foreground/85">FLA × GLD | SÉDITION MUSIC</p>
            <p className="eyebrow border border-amber/60 px-2 py-1 text-amber">
              {tr(copy.releaseDate)}
            </p>
          </div>

          <p className="display mt-4 text-2xl leading-tight">{tr(copy.tagline)}</p>
          <p className="eyebrow mt-2 text-cuban">{tr(copy.cultures)}</p>

          {/* Language switcher — drives the whole site via useLang */}
          <div
            className="mt-5 flex items-center gap-1 border-y border-border py-2"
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
                  "eyebrow rounded-sm px-2 py-1 transition-colors",
                  lang === l
                    ? "text-primary underline underline-offset-4"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {LANG_NAMES[l]}
              </button>
            ))}
          </div>

          {done ? (
            <p role="status" className="mt-5 text-sm leading-relaxed text-amber">
              {tr(copy.done)}
            </p>
          ) : (
            <>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                {tr(copy.follow)}
              </p>
              <form onSubmit={submit} className="mt-3">
                <div className="flex gap-2">
                  <label className="min-w-0 flex-1">
                    <span className="sr-only">{t("email")}</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t("email")}
                      className="w-full border-b border-input bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground focus:border-primary"
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={sending}
                    className="eyebrow shrink-0 bg-primary px-4 py-3 text-primary-foreground transition-colors hover:bg-amber hover:text-amber-foreground disabled:opacity-60"
                  >
                    {sending ? tr(copy.sending) : t("notify_me")}
                  </button>
                </div>
                <label className="mt-3 flex items-start gap-3 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    required
                    className="mt-0.5 size-4 shrink-0 accent-[oklch(0.82_0.145_195)]"
                  />
                  {t("consent_email")}
                </label>
                {failed && (
                  <p role="alert" className="mt-3 text-xs leading-relaxed text-primary">
                    {tr(copy.failed)}
                  </p>
                )}
              </form>
            </>
          )}

          <p className="eyebrow mt-6 text-center text-muted-foreground">seditionstyle.ca</p>
        </div>
      </div>
    </div>
  );
}
