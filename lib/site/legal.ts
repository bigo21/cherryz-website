// Facts stated by the legal pages. Every value set to TODO is a legal
// statement that Loïc must confirm before the page goes live: it is shown as
// « [à compléter] » until then, never guessed.
export const TODO = "à compléter";

export const LEGAL = {
  // Data controller: Umdeny SARL (Loïc's decision, 12 Dec. 2026), with the
  // mentions of business.umdeny.com's privacy policy.
  controller: "Umdeny SARL",
  legalForm: "société à responsabilité limitée de droit camerounais",
  address: "Yaoundé, Cameroun",
  rccm: "RC/YAE/2019/B/2979",
  rccmRegistry: "Registre du Commerce et du Crédit Mobilier de Yaoundé",
  /** Address where people exercise their rights, as on business.umdeny.com. */
  privacyEmail: "support@umdeny.com",
  /** How Cherryz relates to Umdeny SARL (Loïc, 12 Dec. 2026). */
  cherryzRelation: "un projet",
  /** How long a client's data is kept once the relationship ends, as for Umdeny. */
  clientRetention: "5 ans",
  /** Name and role of the person responsible for what the site publishes. */
  publicationDirector: "Yvan Tadie, CEO d'Umdeny SARL",
  updatedAt: "12 décembre 2026",
} as const;

/** URL of the privacy policy, linked from the footer and the forms. */
export const PRIVACY_HREF = "/politique-de-confidentialite";

/** URL of the legal notice, linked from the footers. */
export const LEGAL_NOTICE_HREF = "/mentions-legales";
