import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { INSTAGRAM_URL, YOUTUBE_URL } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { submitContactRequest } from "@/lib/takatak/contact.functions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Let's talk — contact SEDITION MUSIC" },
      {
        name: "description",
        content:
          "Contact SEDITION MUSIC for booking, press, collaborations, merch support or general enquiries.",
      },
      { property: "og:title", content: "Let's talk — contact SEDITION MUSIC" },
      { property: "og:description", content: "Booking, press, collaborations and support." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const REASONS = [
  { id: "booking", label: { fr: "Réservation", en: "Booking", es: "Booking" } },
  { id: "press", label: { fr: "Presse", en: "Press", es: "Prensa" } },
  { id: "collab", label: { fr: "Collaborations", en: "Collaborations", es: "Colaboraciones" } },
  { id: "merch", label: { fr: "Boutique", en: "Merch support", es: "Soporte tienda" } },
  { id: "general", label: { fr: "Général", en: "General", es: "General" } },
  { id: "privacy", label: { fr: "Vie privée", en: "Privacy", es: "Privacidad" } },
] as const;

function ContactPage() {
  const { tr, lang } = useLang();
  const [reason, setReason] = useState<string>("booking");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  const field =
    "w-full border-b border-border bg-transparent py-3 text-base outline-none placeholder:text-muted-foreground/60 focus:border-primary";

  return (
    <div>
      <header className="border-b border-border px-4 pt-32 pb-10 lg:px-8 lg:pt-44 lg:pb-14">
        <div className="mx-auto max-w-[1600px]">
          <h1 className="display text-[clamp(3.5rem,17vw,15rem)] leading-[0.78]">
            Let&apos;s
            <span className="block pl-[10vw] text-primary">talk.</span>
          </h1>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1600px] gap-16 px-4 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.6fr)] lg:gap-24 lg:px-8 lg:py-20">
        <form
          className="max-w-2xl"
          onSubmit={async (e) => {
            e.preventDefault();
            if (sending) return;
            setSending(true);
            setFailed(false);
            setSent(false);
            const formElement = e.currentTarget;
            const form = new FormData(formElement);
            const attendanceRaw = String(form.get("attendance") ?? "").trim();
            try {
              await submitContactRequest({
                data: {
                  name: String(form.get("name") ?? ""),
                  email: String(form.get("email") ?? ""),
                  phone: String(form.get("phone") ?? ""),
                  category: reason,
                  eventName: String(form.get("event") ?? ""),
                  proposedDate: String(form.get("date") ?? ""),
                  city: String(form.get("city") ?? ""),
                  country: String(form.get("country") ?? ""),
                  venue: String(form.get("venue") ?? ""),
                  estimatedAttendance: attendanceRaw ? Number(attendanceRaw) : undefined,
                  message: String(form.get("message") ?? ""),
                  website: String(form.get("website") ?? ""),
                },
              });
              formElement.reset();
              setSent(true);
            } catch {
              setFailed(true);
            } finally {
              setSending(false);
            }
          }}
        >
          <fieldset>
            <legend className="eyebrow text-muted-foreground">
              {lang === "fr" ? "Motif" : lang === "es" ? "Motivo" : "Reason"}
            </legend>
            <div className="no-scrollbar mt-3 flex gap-x-8 overflow-x-auto border-b border-border pb-4">
              {REASONS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setReason(r.id)}
                  aria-pressed={reason === r.id}
                  className={`eyebrow shrink-0 whitespace-nowrap ${reason === r.id ? "text-primary underline underline-offset-8" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {tr(r.label)}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <label>
              <span className="eyebrow text-muted-foreground">
                {lang === "fr" ? "Nom" : lang === "es" ? "Nombre" : "Name"} *
              </span>
              <input required name="name" className={field} placeholder="—" />
            </label>
            <label>
              <span className="eyebrow text-muted-foreground">Email *</span>
              <input required type="email" name="email" className={field} placeholder="—" />
            </label>
            <label>
              <span className="eyebrow text-muted-foreground">
                {lang === "fr"
                  ? "Organisation"
                  : lang === "es"
                    ? "Organización"
                    : "Company / organization"}
              </span>
              <input name="company" className={field} placeholder="—" />
            </label>
            <label>
              <span className="eyebrow text-muted-foreground">
                {lang === "fr" ? "Téléphone" : lang === "es" ? "Teléfono" : "Phone"}
              </span>
              <input name="phone" className={field} placeholder="—" />
            </label>

            {reason === "booking" && (
              <>
                <label>
                  <span className="eyebrow text-muted-foreground">
                    {lang === "fr" ? "Événement" : lang === "es" ? "Evento" : "Event name"}
                  </span>
                  <input name="event" className={field} placeholder="—" />
                </label>
                <label>
                  <span className="eyebrow text-muted-foreground">
                    {lang === "fr" ? "Ville" : lang === "es" ? "Ciudad" : "City"}
                  </span>
                  <input name="city" className={field} placeholder="—" />
                </label>
                <label>
                  <span className="eyebrow text-muted-foreground">
                    {lang === "fr" ? "Pays" : lang === "es" ? "País" : "Country"}
                  </span>
                  <input name="country" className={field} placeholder="—" />
                </label>
                <label>
                  <span className="eyebrow text-muted-foreground">
                    {lang === "fr"
                      ? "Date proposée"
                      : lang === "es"
                        ? "Fecha propuesta"
                        : "Proposed date"}
                  </span>
                  <input type="date" name="date" className={field} />
                </label>
                <label>
                  <span className="eyebrow text-muted-foreground">
                    {lang === "fr" ? "Salle" : lang === "es" ? "Sala" : "Venue"}
                  </span>
                  <input name="venue" className={field} placeholder="—" />
                </label>
                <label>
                  <span className="eyebrow text-muted-foreground">
                    {lang === "fr"
                      ? "Affluence estimée"
                      : lang === "es"
                        ? "Aforo estimado"
                        : "Estimated attendance"}
                  </span>
                  <input
                    type="number"
                    min={0}
                    name="attendance"
                    className={field}
                    placeholder="—"
                  />
                </label>
              </>
            )}
          </div>

          <label className="mt-8 block">
            <span className="eyebrow text-muted-foreground">Message *</span>
            <textarea
              required
              name="message"
              rows={6}
              className={`${field} resize-none`}
              placeholder="—"
            />
          </label>
          <label className="hidden" aria-hidden="true">
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>

          <button
            type="submit"
            disabled={sending}
            className="eyebrow mt-10 w-full bg-primary px-8 py-5 text-primary-foreground disabled:opacity-60 sm:w-auto"
          >
            {sending
              ? lang === "fr"
                ? "Envoi…"
                : lang === "es"
                  ? "Enviando…"
                  : "Sending…"
              : lang === "fr"
                ? "Envoyer"
                : lang === "es"
                  ? "Enviar"
                  : "Send"}
          </button>

          <p className="mt-4 text-xs text-muted-foreground" role="status">
            {failed
              ? lang === "fr"
                ? "La demande n'a pas été enregistrée. Aucun succès n'est simulé : réessaie plus tard."
                : lang === "es"
                  ? "La solicitud no se registró. No se simula ningún éxito: inténtalo más tarde."
                  : "The request was not recorded. No success is simulated: please try again later."
              : sent
                ? lang === "fr"
                  ? "Demande enregistrée."
                  : lang === "es"
                    ? "Solicitud registrada."
                    : "Request recorded."
                : reason === "privacy"
                  ? lang === "fr"
                    ? "Pour une demande de vie privée, évite d'inclure des renseignements sensibles inutiles."
                    : lang === "es"
                      ? "Para una solicitud de privacidad, evita incluir información sensible innecesaria."
                      : "For a privacy request, avoid including unnecessary sensitive information."
                  : lang === "fr"
                    ? "Le formulaire est traité côté serveur; aucun courriel externe n'est envoyé par cette action."
                    : lang === "es"
                      ? "El formulario se procesa en el servidor; esta acción no envía ningún correo externo."
                      : "The form is processed server-side; this action sends no external email."}
          </p>
        </form>

        <aside>
          <p className="eyebrow text-muted-foreground">Follow</p>
          <ul className="mt-4 space-y-3">
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="display text-3xl hover:text-primary"
              >
                Instagram ↗
              </a>
            </li>
            <li>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noreferrer"
                className="display text-3xl hover:text-primary"
              >
                YouTube ↗
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
