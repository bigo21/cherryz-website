// Shared site constants (contact, booking calendars, navigation).

/**
 * GoHighLevel booking calendars (white label). TEST links from the CRM team
 * (11 Dec. 2026): the domain and some identifiers will change, so each one is
 * written here only. Shown in a Cherryz page (/rendez-vous/<slug>); the direct
 * link is kept for e-mails. Never show the "apporteur" calendars on the site.
 */
export const GHL_BOOKING_HOST = "https://api.rvamply.com";
export const CALENDRIER_DIAGNOSTIC = "diagnostic-connectivite";

type Calendrier = {
  /** GHL calendar id; null while the CRM team has not said which one to show. */
  id: string | null;
  titre: string;
  offre: string;
  /** Unknown while id is null. */
  duree?: string;
  intro: string;
  /** One line on the WiFi Zone choice page: who this calendar is for. */
  pourQui?: string;
};

// The WiFi Zone calendars, in the order of the choice page. Titles and
// durations are the CRM team's; the "pourQui" lines are ours.
const WIFI = {
  "wifi-etude-projet": {
    id: "wifi-etude-projet",
    titre: "Étude de projet Wi-Fi Zone : trouvez la formule adaptée",
    offre: "WiFi Zone",
    duree: "30 min",
    intro: "Choisissez un créneau : un conseiller Cherryz étudie votre projet et vous aide à trouver la formule adaptée.",
    pourQui: "Vous ne savez pas encore quelle formule choisir : on fait le point ensemble.",
  },
  "wifi-franchise": {
    id: "wifi-franchise",
    titre: "Lancer votre Wi-Fi Zone clé en main",
    offre: "WiFi Zone",
    duree: "30 min",
    intro: "Choisissez un créneau : un conseiller Cherryz vous présente l'installation et l'exploitation d'une Wi-Fi Zone clé en main.",
    pourQui: "Vous voulez exploiter votre propre Wi-Fi Zone, installée et prête à vendre.",
  },
  "wifi-porteur": {
    id: "wifi-porteur",
    titre: "Porter un projet Wi-Fi Zone financé avec des investisseurs copropriétaires ou prêteurs",
    offre: "WiFi Zone",
    duree: "30 min",
    intro: "Choisissez un créneau : un conseiller Cherryz vous explique comment financer votre Wi-Fi Zone avec des investisseurs copropriétaires ou prêteurs.",
    pourQui: "Vous avez un site et un projet, et cherchez des investisseurs pour le financer.",
  },
  "wifi-investir": {
    id: "wifi-investir",
    titre: "Investir dans une Wi-Fi Zone",
    offre: "WiFi Zone",
    duree: "30 min",
    intro: "Choisissez un créneau : un conseiller Cherryz vous présente les façons d'investir dans une Wi-Fi Zone.",
    pourQui: "Vous voulez placer votre argent dans une Wi-Fi Zone.",
  },
  "wifi-plateforme": {
    id: "wifi-plateforme",
    titre: "Automatiser la vente de tickets de votre réseau Wi-Fi",
    offre: "WiFi Zone",
    duree: "30 min",
    intro: "Choisissez un créneau : un conseiller Cherryz vous montre comment automatiser la vente de tickets de votre réseau Wi-Fi.",
    pourQui: "Vous avez déjà un réseau Wi-Fi et voulez automatiser la vente de tickets.",
  },
} as const satisfies Record<string, Calendrier>;

/** Every booking page, by slug (/rendez-vous/<slug>). */
export const CALENDRIERS = {
  "internet-b2b": {
    id: CALENDRIER_DIAGNOSTIC,
    titre: "Diagnostic Connectivité",
    offre: "Internet B2B · IP dédiée",
    duree: "30 min",
    intro: "Choisissez un créneau : un conseiller Cherryz fait le point sur votre connexion actuelle et vos besoins en débit et en IP dédiée.",
  },
  ...WIFI,
  // Either "bizlink-etude-faisabilite" (90 min) or
  // "bizlink-rendez-vous-commercial" (45 min): the CRM team will say which.
  bizlink: {
    id: null,
    titre: "Rendez-vous BizLink",
    offre: "BizLink",
    intro: "Choisissez un créneau : un conseiller Cherryz vous présente l'offre BizLink et organise votre étude de faisabilité.",
  },
} satisfies Record<string, Calendrier>;

export type CalendrierSlug = keyof typeof CALENDRIERS;
export const lireCalendrier = (slug: string): Calendrier | null =>
  Object.hasOwn(CALENDRIERS, slug) ? CALENDRIERS[slug as CalendrierSlug] : null;

/** The WiFi Zone calendars, for the choice page. */
export const CALENDRIERS_WIFI = Object.entries(WIFI).map(([slug, c]) => ({ slug, ...c }));

/** Direct link of a GHL calendar (e-mails, WhatsApp). */
export const lienCalendrier = (id: string) => `${GHL_BOOKING_HOST}/widget/bookings/${id}`;
/** GHL's script that sizes the booking frame; once per page. */
export const GHL_EMBED_SCRIPT = `${GHL_BOOKING_HOST}/js/form_embed.js`;

/** The site's booking pages. */
export const RDV = {
  ip: "/rendez-vous/internet-b2b",
  /** Choice page between the WiFi Zone calendars. */
  wifi: "/rendez-vous/wifi-zone",
  bizlink: "/rendez-vous/bizlink",
} as const;

// Quote questionnaires: the primary call to action everywhere on the site.
// Booking a call stays available as the secondary "prefer a call" option.
export const QUOTE = {
  hub: "/demandes",
  ip: "/demandes/internet-b2b",
  wifi: "/demandes/wifi-zone",
} as const;

export const QUOTE_LABEL = "Obtenir mon devis";

export const CONTACT = {
  address: "Yaoundé, Cameroun",
  phoneDisplay: "+237 658 60 20 54",
  phoneHref: "tel:+237658602054",
  whatsapp: "https://wa.me/237658602054",
  email: "support@cherryz.tech",
  emailHref: "mailto:support@cherryz.tech",
  site: "www.cherryz.tech",
  siteHref: "https://www.cherryz.tech",
  linkedin: "https://linkedin.com/company/cherryztech",
  facebook: "https://facebook.com/cherryz.tech",
} as const;

/** BizLink, Internet by radio link: its own page and form; same WhatsApp line as the site. */
export const BIZLINK = {
  href: "/bizlink",
  formHref: "/bizlink#formulaire",
  cta: "Demandez une étude",
  whatsappDisplay: CONTACT.phoneDisplay,
  whatsapp: CONTACT.whatsapp,
} as const;

/** The questionnaire matching the page the visitor is on (the choice page otherwise). */
export function quoteHrefFor(pathname: string | null): string {
  if (pathname?.startsWith(BIZLINK.href)) return BIZLINK.formHref;
  if (pathname?.startsWith("/internet-b2b")) return QUOTE.ip;
  if (pathname?.startsWith("/wifi-zone")) return QUOTE.wifi;
  return QUOTE.hub;
}


export const NAV_LINKS = [
  { label: "Accueil", href: "/" },
  { label: "Internet B2B", href: "/internet-b2b" },
  { label: "WiFi Zone", href: "/wifi-zone" },
  { label: "Contact", href: "/contact" },
] as const;
