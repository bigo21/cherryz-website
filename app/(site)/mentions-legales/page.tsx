import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Fact, Section } from "@/components/site/LegalPage";
import { LEGAL, PRIVACY_HREF } from "@/lib/site/legal";
import { CONTACT } from "@/lib/site/site";

export const metadata: Metadata = {
  title: "Mentions légales | Cherryz",
  description:
    "Éditeur du site cherryz.tech, hébergement, propriété intellectuelle et droit applicable.",
};

const link = "font-semibold text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy";

// Same facts and wording as the identification and standard clauses of
// business.umdeny.com's terms of use. Providers are described by their role,
// never named (Loïc's decision, 12 Dec. 2026).
export default function MentionsLegales() {
  return (
    <LegalPage title="Mentions légales" updatedAt={LEGAL.updatedAt}>
      <Section title="Éditeur du site">
        <p className="m-0">
          Le site cherryz.tech est édité par <strong>{LEGAL.controller}</strong>,{" "}
          {LEGAL.legalForm}, dont le siège est situé à {LEGAL.address}, immatriculée au{" "}
          {LEGAL.rccmRegistry} sous le numéro {LEGAL.rccm}. Cherryz est{" "}
          {LEGAL.cherryzRelation} d&apos;{LEGAL.controller}.
        </p>
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          <li>
            Téléphone et WhatsApp :{" "}
            <a className={link} href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
          </li>
          <li>
            E-mail : <a className={link} href={CONTACT.emailHref}>{CONTACT.email}</a>
          </li>
        </ul>
        <p className="m-0">
          Directeur de la publication : <Fact value={LEGAL.publicationDirector} />.
        </p>
      </Section>

      <Section title="Hébergement">
        <p className="m-0">
          Le site et les données envoyées par ses formulaires sont hébergés par des
          prestataires spécialisés, sur des serveurs situés hors du Cameroun, notamment
          dans l&apos;Union européenne et aux États-Unis. Le détail figure dans la{" "}
          <Link className={link} href={PRIVACY_HREF}>politique de confidentialité</Link>.
        </p>
      </Section>

      <Section title="Données personnelles">
        <p className="m-0">
          Les données que vous nous transmettez sont traitées selon notre{" "}
          <Link className={link} href={PRIVACY_HREF}>politique de confidentialité</Link>,
          qui explique aussi comment exercer vos droits.
        </p>
      </Section>

      <Section title="Propriété intellectuelle">
        <p className="m-0">
          Les textes, visuels, logos et la mise en page du site sont la propriété
          d&apos;{LEGAL.controller} ou de ses partenaires, et sont protégés par le droit
          de la propriété intellectuelle. Les noms et logos des opérateurs et des
          clients cités appartiennent à leurs titulaires respectifs.
        </p>
        <p className="m-0">
          Toute reproduction ou réutilisation, totale ou partielle, sans autorisation
          écrite préalable est interdite, sauf usage strictement personnel et non
          commercial.
        </p>
      </Section>

      <Section title="Estimations et informations du site">
        <p className="m-0">
          Les prix, économies et recettes affichés sur le site sont des estimations
          indicatives. Seul le devis établi par Cherryz après l&apos;étude de votre
          besoin a une valeur contractuelle.
        </p>
      </Section>

      <Section title="Liens vers d'autres services">
        <p className="m-0">
          Le site renvoie vers des services tiers : prise de rendez-vous en ligne,
          messagerie instantanée, réseaux sociaux. Ces services ont leurs propres
          conditions et leur propre politique de confidentialité ; Cherryz n&apos;est pas
          responsable de leur contenu ni de leur fonctionnement.
        </p>
      </Section>

      <Section title="Droit applicable et litiges">
        <p className="m-0">
          Ces mentions sont régies par le droit camerounais. En cas de différend, nous
          vous invitons à nous écrire d&apos;abord à{" "}
          <a className={link} href={CONTACT.emailHref}>{CONTACT.email}</a>, afin de
          rechercher une solution amiable. À défaut d&apos;accord, le litige relève des
          juridictions compétentes de Yaoundé, sous réserve des règles impératives
          applicables.
        </p>
      </Section>
    </LegalPage>
  );
}
