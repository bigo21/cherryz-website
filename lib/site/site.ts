// Shared site constants (contact, booking calendars, navigation).

/**
 * GoHighLevel booking calendars (white label). TEST links from the CRM team
 * (11 Dec. 2026): the domain and some identifiers will change, so each one is
 * written here only. Shown in a Cherryz page (/rendez-vous/<slug>); the direct
 * link is kept for e-mails. Never show the "apporteur" calendars on the site.
 */
export const GHL_BOOKING_HOST = "https://api.rvamply.com";
export const CALENDRIER_DIAGNOSTIC = "diagnostic-connectivite";
export const CALENDRIER_WIFI = "wifi-etude-projet";

export const CALENDRIERS = {
  "internet-b2b": {
    id: CALENDRIER_DIAGNOSTIC,
    titre: "Diagnostic Connectivité",
    offre: "Internet B2B · IP dédiée",
    duree: "30 min",
    intro: "Choisissez un créneau : un conseiller Cherryz fait le point sur votre connexion actuelle et vos besoins en débit et en IP dédiée.",
  },
  "wifi-zone": {
    id: CALENDRIER_WIFI,
    titre: "Étude de projet WiFi Zone",
    offre: "WiFi Zone",
    duree: "30 min",
    intro: "Choisissez un créneau : un conseiller Cherryz étudie votre projet et vous aide à trouver la formule adaptée.",
  },
} as const;

export type CalendrierSlug = keyof typeof CALENDRIERS;

/** Direct link of a GHL calendar (e-mails, WhatsApp). */
export const lienCalendrier = (id: string) => `${GHL_BOOKING_HOST}/widget/bookings/${id}`;
/** GHL's script that sizes the booking frame; once per page. */
export const GHL_EMBED_SCRIPT = `${GHL_BOOKING_HOST}/js/form_embed.js`;

/** The site's booking pages. */
export const RDV = {
  ip: "/rendez-vous/internet-b2b",
  wifi: "/rendez-vous/wifi-zone",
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
