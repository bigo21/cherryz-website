import type { Metadata } from "next";
import LegalPage, { Fact, Section } from "@/components/site/LegalPage";
import { LEGAL } from "@/lib/site/legal";
import { CONTACT } from "@/lib/site/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité | Cherryz",
  description:
    "Quelles données Cherryz collecte avec ses formulaires, pourquoi, qui les reçoit, combien de temps elles sont gardées et comment exercer vos droits.",
};

const link = "font-semibold text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy";
const list = "m-0 flex list-disc flex-col gap-2 pl-5";

/** Address for privacy requests, as a link once it is filled in. */
function PrivacyEmail() {
  return <a className={link} href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>;
}

export default function PolitiqueDeConfidentialite() {
  return (
    <LegalPage title="Politique de confidentialité" updatedAt={LEGAL.updatedAt}>
      <Section title="Responsable du traitement">
        <p className="m-0">
          Le site cherryz.tech est édité par <strong>{LEGAL.controller}</strong>,{" "}
          {LEGAL.legalForm}, dont le siège est situé à {LEGAL.address}, immatriculée au{" "}
          {LEGAL.rccmRegistry} sous le numéro {LEGAL.rccm}. Cherryz est{" "}
          <Fact value={LEGAL.cherryzRelation} /> d&apos;{LEGAL.controller}, qui est
          responsable des traitements décrits ici.
        </p>
        <p className="m-0">
          Pour toute question sur vos données : <PrivacyEmail />.
        </p>
        <p className="m-0">
          Cette politique est établie au regard de la loi camerounaise n° 2024/017 du 23
          décembre 2024 relative à la protection des données à caractère personnel et,
          pour les personnes situées dans l&apos;Union européenne, du Règlement général
          sur la protection des données (RGPD).
        </p>
      </Section>

      <Section title="Ce que couvre cette politique">
        <p className="m-0">
          Elle s&apos;applique à toutes les pages du site cherryz.tech et à ses
          formulaires : questionnaires de devis Internet B2B et WiFi Zone, demande
          d&apos;étude BizLink, formulaire de contact. Elle couvre aussi les e-mails et
          les échanges qui suivent votre demande, ainsi que la prise de rendez-vous en
          ligne proposée sur le site.
        </p>
      </Section>

      <Section title="Données collectées">
        <p className="m-0">Nous ne collectons que ce que vous nous transmettez :</p>
        <ul className={list}>
          <li>
            <strong>Questionnaires de devis Internet B2B et WiFi Zone :</strong> prénom
            et nom, fonction, entreprise, secteur d&apos;activité, numéro de téléphone ou
            de messagerie instantanée, adresse e-mail, ville, quartier et région, votre accord pour être
            recontacté, et vos réponses sur votre projet (connexion et opérateur actuels,
            débit, budget, nombre de postes, usages, site à équiper, électricité…).
          </li>
          <li>
            <strong>Localisation précise</strong>, seulement si vous cliquez sur le
            bouton prévu et l&apos;autorisez dans votre navigateur ; sinon, la
            description que vous saisissez.
          </li>
          <li>
            <strong>Demande d&apos;étude BizLink :</strong> nom du responsable, poste,
            entreprise, ville, téléphone, e-mail et catégorie (école, microfinance,
            hôtel, autre).
          </li>
          <li>
            <strong>Formulaire de contact :</strong> nom, e-mail, et si vous les donnez,
            téléphone, entreprise et message, ainsi que votre besoin.
          </li>
          <li>
            <strong>Contexte de votre demande :</strong> page d&apos;envoi, site
            d&apos;où vous venez, paramètres de campagne (UTM) du lien qui vous a amené,
            type de navigateur, date et heure.
          </li>
          <li>
            <strong>Suivi de votre demande :</strong> statut de votre dossier, son
            historique, et les notes et rendez-vous de l&apos;équipe commerciale.
          </li>
        </ul>
        <p className="m-0">
          Nous ne collectons sur ce site aucune donnée bancaire, aucun mot de passe et
          aucune pièce d&apos;identité.
        </p>
      </Section>

      <Section title="Pourquoi nous les utilisons, et sur quelle base">
        <ul className={list}>
          <li>
            <strong>Étudier votre besoin et établir votre devis</strong>, vous recontacter
            et organiser une étude sur place : sur la base de votre demande et des
            démarches précontractuelles que vous sollicitez, et, pour les questionnaires
            de devis, de votre consentement donné en cochant la case prévue.
          </li>
          <li>
            <strong>Vous confirmer la réception de votre demande</strong> par e-mail.
          </li>
          <li>
            <strong>Assurer le suivi commercial</strong> (relances, rendez-vous, suivi de
            votre dossier) : sur la base de notre intérêt légitime à suivre les demandes
            reçues, et de votre accord pour être contacté.
          </li>
          <li>
            <strong>Protéger le site contre les envois automatisés et les erreurs de
            saisie</strong>, par exemple en vérifiant que le domaine de votre adresse
            e-mail peut recevoir des messages : sur la base de notre intérêt légitime.
          </li>
          <li>
            <strong>Respecter nos obligations légales</strong>, notamment de conservation
            et de réponse aux autorités.
          </li>
        </ul>
        <p className="m-0">
          Le site ne mesure pas l&apos;audience et n&apos;utilise vos données à aucune
          fin publicitaire.
        </p>
      </Section>

      <Section title="Qui reçoit vos données">
        <p className="m-0">
          <strong>L&apos;équipe Cherryz</strong> chargée des demandes. Elle y accède par
          un espace réservé, protégé par mot de passe et double authentification.
        </p>
        <p className="m-0">
          <strong>Notre outil de gestion de la relation client</strong>, où chaque
          demande est reportée sur une fiche contact. Il est commun au site
          business.umdeny.com : si vous avez aussi fait une demande sur ce site, vous
          n&apos;avez qu&apos;une seule fiche, qui réunit les deux.
        </p>
        <p className="m-0">
          <strong>Nos prestataires techniques</strong>, qui agissent sur nos instructions :
        </p>
        <ul className={list}>
          <li>l&apos;hébergeur du site ;</li>
          <li>notre base de données, hébergée par un prestataire, où sont enregistrées les demandes ;</li>
          <li>un prestataire d&apos;envoi d&apos;e-mails, pour les confirmations et les notifications ;</li>
          <li>l&apos;éditeur de notre outil de gestion de la relation client.</li>
        </ul>
        <p className="m-0">
          Si vous réservez un créneau avec notre outil de prise de rendez-vous en ligne ou
          nous écrivez sur une messagerie instantanée, ces services traitent aussi vos
          données, selon leur propre politique.
        </p>
        <p className="m-0">
          <strong>Cherryz ne vend, ne loue et ne cède jamais vos données</strong> à des
          tiers à des fins commerciales ou publicitaires.
        </p>
      </Section>

      <Section title="Transferts hors du Cameroun">
        <p className="m-0">
          Plusieurs de ces prestataires traitent des données hors du Cameroun, notamment
          dans l&apos;Union européenne et aux États-Unis. Nous ne recourons qu&apos;à des prestataires liés par un
          engagement contractuel de protection des données, et nous accomplissons auprès
          de l&apos;autorité camerounaise de protection des données les formalités que la
          loi n° 2024/017 prévoit pour ces transferts.
        </p>
      </Section>

      <Section title="Durées de conservation">
        <ul className={list}>
          <li>
            <strong>Demande sans suite :</strong> supprimée de notre base 3 ans après son
            envoi.
          </li>
          <li>
            <strong>Contexte de la demande</strong> (page d&apos;envoi, site
            d&apos;origine, campagne, navigateur) : effacé au bout de 13 mois.
          </li>
          <li>
            <strong>Client :</strong> pendant toute la relation, puis{" "}
            <Fact value={LEGAL.clientRetention} /> après sa fin, conformément aux
            obligations légales de conservation.
          </li>
          <li>
            <strong>Fiche de l&apos;outil de gestion de la relation client :</strong> conservée tant que la
            relation commerciale le justifie ; elle n&apos;est pas supprimée par
            l&apos;effacement automatique de la base, mais l&apos;est sur votre demande
            (voir « Vos droits »).
          </li>
        </ul>
      </Section>

      <Section title="Cookies et stockage sur votre appareil">
        <p className="m-0">
          Le site ne dépose ni cookie publicitaire ni cookie de mesure d&apos;audience.
        </p>
        <ul className={list}>
          <li>
            Pendant que vous remplissez un questionnaire de devis, vos réponses sont
            gardées dans votre navigateur pour ne pas les perdre. Elles ne nous
            parviennent qu&apos;à l&apos;envoi.
          </li>
          <li>
            Les paramètres de campagne (UTM) du lien qui vous a amené sont gardés de la
            même façon, pour être joints à votre demande.
          </li>
        </ul>
        <p className="m-0">
          Ces informations restent dans l&apos;onglet et disparaissent quand vous le
          fermez. Seuls l&apos;espace réservé à l&apos;équipe et l&apos;accès de
          prévisualisation du site utilisent des cookies, strictement nécessaires.
        </p>
        <p className="m-0">
          Le calendrier de prise de rendez-vous est fourni par un service tiers, qui peut
          utiliser ses propres cookies, selon sa propre politique.
        </p>
      </Section>

      <Section title="Vos droits">
        <p className="m-0">Vous disposez à tout moment des droits suivants sur vos données :</p>
        <ul className={list}>
          <li><strong>accès</strong> : obtenir une copie des données que nous détenons sur vous ;</li>
          <li><strong>rectification</strong> : corriger une donnée inexacte ou incomplète ;</li>
          <li>
            <strong>effacement</strong> : demander la suppression de vos données, sauf
            obligation légale de les conserver ;
          </li>
          <li>
            <strong>opposition</strong> : refuser d&apos;être relancé, à tout moment et
            sans justification ;
          </li>
          <li><strong>limitation</strong> : demander le gel temporaire d&apos;un traitement ;</li>
          <li>
            <strong>portabilité</strong> : recevoir vos données dans un format structuré
            et lisible par machine ;
          </li>
          <li>
            <strong>retrait du consentement</strong> : à tout moment, sans remettre en
            cause ce qui a été fait avant.
          </li>
        </ul>
        <p className="m-0">
          Pour les exercer, écrivez à <PrivacyEmail /> en indiquant l&apos;adresse e-mail
          utilisée dans votre demande. Nous pourrons vous demander de confirmer votre
          identité, et nous répondons dans un délai de 30 jours au plus.
        </p>
        <p className="m-0">
          Quand vous demandez l&apos;effacement, vos demandes Cherryz sont supprimées de
          notre base, et votre fiche de l&apos;outil de gestion de la relation client
          aussi. Si cette fiche sert encore à une demande faite sur business.umdeny.com,
          seules les informations venues de cherryz.tech en sont retirées.
        </p>
      </Section>

      <Section title="Sécurité">
        <p className="m-0">
          Les échanges avec le site sont chiffrés (HTTPS). Les formulaires peuvent
          enregistrer une demande, mais personne ne peut la relire depuis le site : seuls
          les membres habilités de l&apos;équipe y ont accès. Les envois automatisés sont
          filtrés.
        </p>
        <p className="m-0">
          En cas d&apos;incident touchant vos données et présentant un risque pour vos
          droits, nous en informons l&apos;autorité compétente et, si nécessaire, les
          personnes concernées, dans les délais prévus par la loi.
        </p>
      </Section>

      <Section title="Réclamation">
        <p className="m-0">
          Si vous estimez, après nous avoir contactés, que vos droits ne sont pas
          respectés, vous pouvez saisir l&apos;Autorité de protection des données à
          caractère personnel du Cameroun, instituée par la loi n° 2024/017 du 23
          décembre 2024. Si vous résidez dans l&apos;Union européenne, vous pouvez aussi
          saisir l&apos;autorité de protection des données de votre pays (en France, la
          CNIL).
        </p>
      </Section>

      <Section title="Modifications">
        <p className="m-0">
          Nous pouvons modifier cette politique, notamment pour suivre l&apos;évolution
          de la loi ou de nos services. La date de la dernière mise à jour figure en haut
          de cette page. Pour une question, écrivez aussi à{" "}
          <a className={link} href={CONTACT.emailHref}>{CONTACT.email}</a>.
        </p>
      </Section>
    </LegalPage>
  );
}
