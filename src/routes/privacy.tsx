import { createFileRoute, Link } from "@tanstack/react-router";
import { useLang, type Localized } from "@/lib/i18n";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy / Confidentialité — SEDITION MUSIC" },
      {
        name: "description",
        content:
          "Privacy notice for SEDITION MUSIC: consent, data use, rights and the person responsible for personal information.",
      },
      { name: "robots", content: "index,follow" },
    ],
  }),
  component: PrivacyPage,
});

const copy = {
  title: {
    fr: "Confidentialité",
    en: "Privacy",
    es: "Privacidad",
  },
  updated: {
    fr: "Mise à jour : 12 décembre 2026",
    en: "Updated: December 12, 2026",
    es: "Actualizado: 12 de diciembre de 2026",
  },
  intro: {
    fr: "SEDITION MUSIC limite la collecte aux renseignements nécessaires au service demandé. Cette page décrit les traitements visibles dans l’application actuelle et n’invente pas de coordonnées, de durées ou de fournisseurs qui ne sont pas confirmés.",
    en: "SEDITION MUSIC limits collection to information needed for the service requested. This page describes processing visible in the current application and does not invent contact details, retention periods or providers that have not been confirmed.",
    es: "SEDITION MUSIC limita la recopilación a los datos necesarios para el servicio solicitado. Esta página describe los tratamientos visibles en la aplicación actual y no inventa datos de contacto, plazos de conservación ni proveedores no confirmados.",
  },
  responsibleTitle: {
    fr: "Responsable des renseignements personnels",
    en: "Person responsible for personal information",
    es: "Responsable de la información personal",
  },
  responsible: {
    fr: "Pierre Lévesque est le responsable désigné. Les demandes liées à la vie privée peuvent être préparées depuis la page Contact; aucun renseignement sensible ne doit être envoyé tant que le canal de livraison du formulaire n’est pas confirmé en production.",
    en: "Pierre Lévesque is the designated person responsible. Privacy requests can be prepared from the Contact page; sensitive information should not be submitted until the form delivery channel is confirmed in production.",
    es: "Pierre Lévesque es la persona responsable designada. Las solicitudes de privacidad pueden prepararse desde la página Contacto; no se debe enviar información sensible hasta que el canal de entrega del formulario esté confirmado en producción.",
  },
  collectedTitle: {
    fr: "Renseignements et usages",
    en: "Information and uses",
    es: "Información y usos",
  },
  collected: {
    fr: "Le site mémorise localement la langue choisie et l’état d’affichage du popup BANDIDO. Si une personne s’inscrit à BANDIDO, le courriel, la langue et le consentement explicite sont destinés au système d’identité TAKATAK et à la liste d’infolettre. Les espaces compte, billets, commandes, adhésion et soutien peuvent traiter les renseignements nécessaires seulement lorsqu’ils sont réellement activés.",
    en: "The site stores the selected language and BANDIDO popup state locally in the browser. If a person signs up for BANDIDO, the email address, language and explicit consent are intended for the TAKATAK identity system and newsletter list. Account, ticket, order, membership and support areas may process required information only when those services are actually enabled.",
    es: "El sitio guarda localmente el idioma seleccionado y el estado del popup BANDIDO. Si una persona se registra para BANDIDO, el correo, el idioma y el consentimiento explícito están destinados al sistema de identidad TAKATAK y a la lista de boletín. Las áreas de cuenta, entradas, pedidos, membresía y soporte pueden tratar la información necesaria solo cuando esos servicios estén realmente habilitados.",
  },
  consentTitle: {
    fr: "Consentement",
    en: "Consent",
    es: "Consentimiento",
  },
  consent: {
    fr: "L’inscription BANDIDO exige une case de consentement non cochée par défaut. Fermer le popup ou ne pas s’inscrire ne constitue pas un consentement. Le choix de langue et la fermeture du popup utilisent le stockage local du navigateur pour l’expérience du site.",
    en: "BANDIDO signup requires a consent checkbox that is not preselected. Closing the popup or not signing up is not consent. Language choice and popup dismissal use browser local storage for the site experience.",
    es: "El registro BANDIDO exige una casilla de consentimiento no seleccionada por defecto. Cerrar el popup o no registrarse no constituye consentimiento. La elección de idioma y el cierre del popup usan almacenamiento local del navegador para la experiencia del sitio.",
  },
  providersTitle: {
    fr: "Infrastructure",
    en: "Infrastructure",
    es: "Infraestructura",
  },
  providers: {
    fr: "Le code courant utilise Supabase pour la base de données, l’authentification et les fonctions serveur, et Lovable pour la chaîne de publication de l’application. Aucun autre fournisseur de traitement n’est affirmé ici sans preuve de configuration active.",
    en: "The current code uses Supabase for database, authentication and server functions, and Lovable for the application publishing workflow. No other processing provider is asserted here without evidence of active configuration.",
    es: "El código actual utiliza Supabase para base de datos, autenticación y funciones de servidor, y Lovable para el flujo de publicación de la aplicación. No se afirma ningún otro proveedor de tratamiento sin prueba de configuración activa.",
  },
  retentionTitle: {
    fr: "Conservation",
    en: "Retention",
    es: "Conservación",
  },
  retention: {
    fr: "Les durées détaillées de conservation ne sont pas encore publiées parce qu’elles doivent être confirmées par le responsable. D’ici là, le principe appliqué est de ne conserver que ce qui est nécessaire au but déclaré, aux obligations applicables et au traitement des demandes de retrait ou de suppression.",
    en: "Detailed retention periods are not yet published because they must be confirmed by the person responsible. Until then, the stated principle is to retain only what is necessary for the declared purpose, applicable obligations and processing of withdrawal or deletion requests.",
    es: "Los plazos detallados de conservación aún no se publican porque deben ser confirmados por la persona responsable. Mientras tanto, el principio es conservar solo lo necesario para la finalidad declarada, las obligaciones aplicables y las solicitudes de retiro o eliminación.",
  },
  rightsTitle: {
    fr: "Vos droits",
    en: "Your rights",
    es: "Tus derechos",
  },
  rights: {
    fr: "Vous pouvez demander l’accès ou la correction de vos renseignements, retirer un consentement et demander la suppression lorsque la loi le permet. Le mécanisme serveur de demandes doit encore être certifié en production; la page Contact indique clairement lorsqu’aucun message n’a été transmis.",
    en: "You may request access to or correction of your information, withdraw consent and request deletion where permitted by law. The server-side request mechanism still has to be certified in production; the Contact page clearly states when no message has been transmitted.",
    es: "Puedes solicitar acceso o corrección de tus datos, retirar el consentimiento y pedir su eliminación cuando la ley lo permita. El mecanismo de solicitudes del servidor todavía debe certificarse en producción; la página Contacto indica claramente cuando no se ha transmitido ningún mensaje.",
  },
} satisfies Record<string, Localized>;

function Section({ title, body }: { title: string; body: string }) {
  return (
    <section className="border-t border-border py-8">
      <h2 className="display text-3xl sm:text-4xl">{title}</h2>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">{body}</p>
    </section>
  );
}

function PrivacyPage() {
  const { tr, lang } = useLang();

  return (
    <div className="mx-auto max-w-[1100px] px-4 pt-32 pb-20 lg:px-8 lg:pt-44">
      <p className="eyebrow text-primary">SEDITION MUSIC</p>
      <h1 className="display mt-3 text-[clamp(3.5rem,12vw,9rem)] leading-[0.82]">
        {tr(copy.title)}
      </h1>
      <p className="mt-5 text-xs text-muted-foreground">{tr(copy.updated)}</p>
      <p className="mt-8 max-w-3xl text-base leading-8 text-foreground/80">{tr(copy.intro)}</p>

      <div className="mt-12">
        <Section title={tr(copy.responsibleTitle)} body={tr(copy.responsible)} />
        <Section title={tr(copy.collectedTitle)} body={tr(copy.collected)} />
        <Section title={tr(copy.consentTitle)} body={tr(copy.consent)} />
        <Section title={tr(copy.providersTitle)} body={tr(copy.providers)} />
        <Section title={tr(copy.retentionTitle)} body={tr(copy.retention)} />
        <Section title={tr(copy.rightsTitle)} body={tr(copy.rights)} />
      </div>

      <Link
        to="/contact"
        className="eyebrow mt-6 inline-flex bg-primary px-6 py-4 text-primary-foreground"
      >
        {lang === "fr"
          ? "Préparer une demande"
          : lang === "es"
            ? "Preparar una solicitud"
            : "Prepare a request"}
      </Link>
    </div>
  );
}
