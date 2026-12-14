// Shared site constants (contact, booking calendars, navigation).

/**
 * GoHighLevel booking calendars (white label), on the final domain
 * rendez-vous.umdeny.com (14 Dec. 2026). Each identifier is written here only.
 * The site links to them (new tab), it does not show them inside its pages.
 * Never show the "apporteur" calendars on the site.
 */
export const GHL_BOOKING_HOST = "https://rendez-vous.umdeny.com";
export const CALENDRIER_DIAGNOSTIC = "diagnostic-connectivite";

export type Calendrier = {
  /** GHL calendar id (…/widget/bookings/<id>). */
  id: string;
  titre: string;
  offre: string;
  duree: string;
  /** One line under its button: who this calendar is for. */
  pourQui: string;
};

const cal = (c: Calendrier) => c;

// Every GHL calendar the site may show. Titles and durations are the CRM
// team's; "pourQui" is ours. Internet B2B has one calendar,
// CALENDRIER_DIAGNOSTIC, linked directly.
const C = {
  wifiEtude: cal({
    id: "wifi-etude-projet",
    titre: "Étude de projet Wi-Fi Zone : trouvez la formule adaptée",
    offre: "WiFi Zone",
    duree: "30 min",
    pourQui: "Nouveau projet, extension ou amélioration de votre réseau : on étudie votre besoin et la formule adaptée.",
  }),
  wifiFranchise: cal({
    id: "wifi-franchise",
    titre: "Lancer votre Wi-Fi Zone clé en main",
    offre: "WiFi Zone",
    duree: "30 min",
    pourQui: "Vous voulez exploiter votre propre Wi-Fi Zone, installée et prête à vendre.",
  }),
  wifiPorteur: cal({
    id: "wifi-porteur",
    titre: "Porter un projet Wi-Fi Zone financé avec des investisseurs copropriétaires ou prêteurs",
    offre: "WiFi Zone",
    duree: "30 min",
    pourQui: "Vous avez un site et un projet, et cherchez des investisseurs pour le financer.",
  }),
  wifiInvestir: cal({
    id: "wifi-investir",
    titre: "Investir dans une Wi-Fi Zone",
    offre: "WiFi Zone",
    duree: "30 min",
    pourQui: "Vous voulez placer votre argent dans une Wi-Fi Zone.",
  }),
  wifiPlateforme: cal({
    id: "wifi-plateforme",
    titre: "Automatiser la vente de tickets de votre réseau Wi-Fi",
    offre: "WiFi Zone",
    duree: "30 min",
    pourQui: "Vous avez déjà un réseau Wi-Fi installé : démonstration de la plateforme et compatibilité de votre routeur, sans changer votre installation. Pour l'étendre ou le modifier, choisissez l'étude de projet.",
  }),
  bizlinkEtude: cal({
    id: "bizlink-etude-faisabilite",
    titre: "BizLink – Étude de faisabilité",
    offre: "BizLink",
    duree: "90 min",
    pourQui: "Vous voulez savoir si votre site peut recevoir BizLink.",
  }),
  bizlinkCommercial: cal({
    id: "bizlink-rendez-vous-commercial",
    titre: "BizLink – Rendez-vous commercial",
    offre: "BizLink",
    duree: "45 min",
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

/** Calendars offered on each offer's page (section #rendez-vous). */
export const GROUPES = {
  wifiZone: {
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
} satisfies Record<string, Groupe>;

/** Direct link of a GHL calendar (buttons, e-mails). */
export const lienCalendrier = (id: string) => `${GHL_BOOKING_HOST}/widget/bookings/${id}`;

/** Sections listing an offer's calendars, for offers with several. */
export const RDV = {
  wifi: "/wifi-zone#rendez-vous",
  bizlink: "/bizlink#rendez-vous",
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
