// Shared site constants (contact, booking calendars, navigation).

/**
 * GoHighLevel booking calendars (white label). TEST links from the CRM team
 * (11 Dec. 2026): the domain and some identifiers will change, so each one is
 * written here only. Shown in a Cherryz page (/rendez-vous/<slug>); the direct
 * link is kept for e-mails. Never show the "apporteur" calendars on the site.
 */
export const GHL_BOOKING_HOST = "https://api.rvamply.com";
export const CALENDRIER_DIAGNOSTIC = "diagnostic-connectivite";

export type Calendrier = {
  /** GHL calendar id, also the slug of its page (/rendez-vous/<id>). */
  id: string;
  titre: string;
  offre: string;
  duree: string;
  intro: string;
  /** One line on the choice page: who this calendar is for. */
  pourQui: string;
};

const cal = (c: Calendrier) => c;

// Every GHL calendar the site may show. Titles and durations are the CRM
// team's; "intro" and "pourQui" are ours.
const C = {
  diagnostic: cal({
    id: CALENDRIER_DIAGNOSTIC,
    titre: "Diagnostic Connectivité",
    offre: "Internet B2B · IP dédiée",
    duree: "30 min",
    intro: "Choisissez un créneau : un conseiller Cherryz fait le point sur votre connexion actuelle et vos besoins en débit et en IP dédiée.",
    pourQui: "Vous voulez une connexion professionnelle ou une IP dédiée.",
  }),
  wifiEtude: cal({
    id: "wifi-etude-projet",
    titre: "Étude de projet Wi-Fi Zone : trouvez la formule adaptée",
    offre: "WiFi Zone",
    duree: "30 min",
    intro: "Choisissez un créneau : un conseiller Cherryz étudie votre projet et vous aide à trouver la formule adaptée.",
    pourQui: "Vous ne savez pas encore quelle formule choisir : on fait le point ensemble.",
  }),
  wifiFranchise: cal({
    id: "wifi-franchise",
    titre: "Lancer votre Wi-Fi Zone clé en main",
    offre: "WiFi Zone",
    duree: "30 min",
    intro: "Choisissez un créneau : un conseiller Cherryz vous présente l'installation et l'exploitation d'une Wi-Fi Zone clé en main.",
    pourQui: "Vous voulez exploiter votre propre Wi-Fi Zone, installée et prête à vendre.",
  }),
  wifiPorteur: cal({
    id: "wifi-porteur",
    titre: "Porter un projet Wi-Fi Zone financé avec des investisseurs copropriétaires ou prêteurs",
    offre: "WiFi Zone",
    duree: "30 min",
    intro: "Choisissez un créneau : un conseiller Cherryz vous explique comment financer votre Wi-Fi Zone avec des investisseurs copropriétaires ou prêteurs.",
    pourQui: "Vous avez un site et un projet, et cherchez des investisseurs pour le financer.",
  }),
  wifiInvestir: cal({
    id: "wifi-investir",
    titre: "Investir dans une Wi-Fi Zone",
    offre: "WiFi Zone",
    duree: "30 min",
    intro: "Choisissez un créneau : un conseiller Cherryz vous présente les façons d'investir dans une Wi-Fi Zone.",
    pourQui: "Vous voulez placer votre argent dans une Wi-Fi Zone.",
  }),
  wifiPlateforme: cal({
    id: "wifi-plateforme",
    titre: "Automatiser la vente de tickets de votre réseau Wi-Fi",
    offre: "WiFi Zone",
    duree: "30 min",
    intro: "Choisissez un créneau : un conseiller Cherryz vous montre comment automatiser la vente de tickets de votre réseau Wi-Fi.",
    pourQui: "Vous avez déjà un réseau Wi-Fi et voulez automatiser la vente de tickets.",
  }),
  bizlinkEtude: cal({
    id: "bizlink-etude-faisabilite",
    titre: "BizLink – Étude de faisabilité",
    offre: "BizLink",
    duree: "90 min",
    intro: "Choisissez un créneau : un conseiller Cherryz vérifie avec vous que votre site peut recevoir BizLink.",
    pourQui: "Vous voulez savoir si votre site peut recevoir BizLink.",
  }),
  bizlinkCommercial: cal({
    id: "bizlink-rendez-vous-commercial",
    titre: "BizLink – Rendez-vous commercial",
    offre: "BizLink",
    duree: "45 min",
    intro: "Choisissez un créneau : un conseiller Cherryz vous présente l'offre BizLink, ses forfaits et ses conditions.",
    pourQui: "Vous voulez connaître l'offre BizLink, ses forfaits et ses conditions.",
  }),
};

export type Groupe = {
  offre: string;
  /** The calendars offered, one per line: delete a line to stop offering one. */
  calendriers: Calendrier[];
  /** Highlight the first calendar as the default for visitors who hesitate. */
  conseil?: boolean;
};

/** Booking pages of an offer (/rendez-vous/<slug>): a choice between its
 *  calendars, or the calendar itself when only one is left. */
export const GROUPES: Record<string, Groupe> = {
  "internet-b2b": {
    offre: "Internet B2B · IP dédiée",
    calendriers: [C.diagnostic],
  },
  "wifi-zone": {
    offre: "WiFi Zone",
    conseil: true,
    calendriers: [
      C.wifiEtude,
      C.wifiFranchise,
      C.wifiPorteur,
      C.wifiInvestir,
      C.wifiPlateforme,
    ],
  },
  // The CRM team will say whether to keep one or both.
  bizlink: {
    offre: "BizLink",
    calendriers: [
      C.bizlinkEtude,
      C.bizlinkCommercial,
    ],
  },
};

/** What /rendez-vous/<slug> shows: an offer's page or one of its calendars. */
export function lireRendezVous(slug: string):
  | { groupe: Groupe; slug: string; cal?: undefined }
  | { cal: Calendrier; groupe: Groupe; slug: string }
  | null {
  if (Object.hasOwn(GROUPES, slug)) return { groupe: GROUPES[slug], slug };
  for (const [g, groupe] of Object.entries(GROUPES)) {
    const c = groupe.calendriers.find((x) => x.id === slug);
    if (c) return { cal: c, groupe, slug: g };
  }
  return null;
}

/** Every /rendez-vous/<slug>: the offers, then their calendars when they have several. */
export const SLUGS_RENDEZ_VOUS = Object.entries(GROUPES).flatMap(([slug, g]) => [
  slug,
  ...(g.calendriers.length > 1 ? g.calendriers.map((c) => c.id) : []),
]);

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
