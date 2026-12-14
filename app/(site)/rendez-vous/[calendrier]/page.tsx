import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import BookingFrame from "@/components/rendez-vous/BookingFrame";
import { CalendarIcon, WhatsAppIcon } from "@/components/site/icons";
import {
  CONTACT,
  SLUGS_RENDEZ_VOUS,
  lienCalendrier,
  lireRendezVous,
  type Calendrier,
  type Groupe,
} from "@/lib/site/site";

// Only the offers and calendars listed in GROUPES (lib/site/site.ts) have a page.
export const dynamicParams = false;

export function generateStaticParams() {
  return SLUGS_RENDEZ_VOUS.map((calendrier) => ({ calendrier }));
}

type Params = { params: Promise<{ calendrier: string }> };

/** The calendar a page shows, if it shows only one. */
function seul(r: NonNullable<ReturnType<typeof lireRendezVous>>): Calendrier | null {
  return r.cal ?? (r.groupe.calendriers.length === 1 ? r.groupe.calendriers[0] : null);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const r = lireRendezVous((await params).calendrier);
  if (!r) return {};
  const cal = seul(r);
  return cal
    ? { title: `${cal.titre} : réserver un créneau | Cherryz`, description: cal.intro }
    : {
        title: `Rendez-vous ${r.groupe.offre} : choisissez votre projet | Cherryz`,
        description: r.groupe.calendriers.map((c) => c.titre).join(" · "),
      };
}

export default async function RendezVous({ params }: Params) {
  const r = lireRendezVous((await params).calendrier);
  if (!r) notFound();
  const cal = seul(r);
  return cal ? (
    <CalendrierVue cal={cal} retour={r.cal ? { href: `/rendez-vous/${r.slug}`, offre: r.groupe.offre } : null} />
  ) : (
    <Choix groupe={r.groupe} />
  );
}

/** Same duration for every calendar of the offer, if so. */
function dureeCommune(g: Groupe): string | null {
  const d = new Set(g.calendriers.map((c) => c.duree));
  return d.size === 1 ? [...d][0] : null;
}

function Entete({ offre, titre, intro, duree, children }: { offre: string; titre: string; intro: string; duree: string | null; children?: ReactNode }) {
  return (
    <header className="relative overflow-hidden bg-navy-deep pb-[60px] pt-[150px]">
      <div
        className="absolute bottom-0 right-0 top-0 z-0 w-[42%] opacity-90"
        style={{ background: "linear-gradient(135deg,rgba(160,4,45,.9),rgba(125,3,35,.82))", clipPath: "polygon(42% 0,100% 0,100% 100%,14% 100%)" }}
      />
      <div className="relative z-[1] mx-auto max-w-[1280px] px-6 md:px-12">
        <div className="mb-[22px] inline-flex items-center gap-[9px] rounded-full border border-white/[0.22] bg-white/[0.04] px-[15px] py-2">
          <span className="inline-block h-[7px] w-[7px] rounded-full bg-accent-pink shadow-[0_0_10px_1px_#e11d63]" />
          <span className="font-condensed text-[12.5px] font-semibold tracking-[1.6px] text-white/90">
            RENDEZ-VOUS · {offre.toUpperCase()}
          </span>
        </div>
        <h1 className="m-0 max-w-[860px] text-balance font-condensed text-[clamp(38px,5.4vw,60px)] font-bold leading-[0.98] tracking-[-0.4px] text-white">
          {titre}
        </h1>
        <p className="mt-[18px] max-w-[600px] font-sans text-[18px] leading-[1.55] text-white/[0.78]">{intro}</p>
        <p className="mt-4 inline-flex items-center gap-2 font-condensed text-[16px] font-semibold tracking-[0.4px] text-white/90">
          <CalendarIcon className="text-[18px]" /> {duree ? `${duree} · ` : ""}gratuit et sans engagement
        </p>
        {children}
      </div>
    </header>
  );
}

const whatsapp = (texte: string) => (
  <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-navy underline underline-offset-4">
    <WhatsAppIcon className="h-4 w-4 text-[#128c4a]" /> {texte}
  </a>
);

function CalendrierVue({ cal, retour }: { cal: Calendrier; retour: { href: string; offre: string } | null }) {
  return (
    <>
      <Entete offre={cal.offre} titre={cal.titre} intro={cal.intro} duree={cal.duree}>
        {retour && (
          <p className="mt-3">
            <Link href={retour.href} className="font-sans text-[15px] text-white/70 underline underline-offset-4 hover:text-white">
              ← Choisir un autre rendez-vous {retour.offre}
            </Link>
          </p>
        )}
      </Entete>
      <section className="bg-surface pb-[90px] pt-12">
        <div className="mx-auto max-w-[960px] px-4 md:px-12">
          <div className="overflow-hidden rounded-[20px] border border-navy/[0.08] bg-white p-2 shadow-[0_30px_60px_-44px_rgba(16,27,40,.5)] sm:p-4">
            <BookingFrame id={cal.id} title={`Calendrier : ${cal.titre}`} />
          </div>
          <p className="mt-6 text-center font-sans text-[15px] text-navy/65">
            Le calendrier ne s&apos;affiche pas ?{" "}
            <a href={lienCalendrier(cal.id)} target="_blank" rel="noopener noreferrer" className="font-semibold text-cherry-alt underline underline-offset-4">
              Ouvrir le calendrier
            </a>{" "}
            ou {whatsapp("écrivez-nous sur WhatsApp")}
            . <Link href="/contact" className="underline underline-offset-4">Autres moyens de contact</Link>
          </p>
        </div>
      </section>
    </>
  );
}

function Carte({ c, duree, grande }: { c: Calendrier; duree: boolean; grande?: boolean }) {
  return (
    <Link
      href={`/rendez-vous/${c.id}`}
      className={
        grande
          ? "group block rounded-[20px] border-2 border-cherry-alt bg-white p-6 shadow-[0_30px_60px_-44px_rgba(16,27,40,.5)] transition-colors hover:bg-cherry-alt/[0.03] sm:p-8"
          : "group flex h-full flex-col rounded-[16px] border border-navy/[0.1] bg-white p-6 transition-colors hover:border-cherry-alt"
      }
    >
      {grande && (
        <span className="mb-2 block font-condensed text-[13px] font-semibold tracking-[1.4px] text-cherry-alt">
          VOUS HÉSITEZ ? COMMENCEZ ICI
        </span>
      )}
      <span className={`block text-balance font-condensed font-bold text-navy ${grande ? "text-[26px] leading-[1.1]" : "text-[21px] leading-[1.15]"}`}>
        {c.titre}
      </span>
      <span className={`mt-2 block font-sans leading-[1.55] text-navy/70 ${grande ? "text-[16px]" : "flex-1 text-[15.5px]"}`}>{c.pourQui}</span>
      <span className="mt-4 inline-flex items-center gap-3 font-condensed text-[16px] font-bold text-cherry-alt">
        <span className="group-hover:underline">Choisir un créneau →</span>
        {duree && (
          <span className="inline-flex items-center gap-1 font-semibold text-navy/55">
            <CalendarIcon className="text-[15px]" /> {c.duree}
          </span>
        )}
      </span>
    </Link>
  );
}

function Choix({ groupe }: { groupe: Groupe }) {
  const commune = dureeCommune(groupe);
  const [premier, ...autres] = groupe.calendriers;
  const liste = groupe.conseil ? autres : groupe.calendriers;
  return (
    <>
      <Entete
        offre={groupe.offre}
        titre="Quel est votre projet ?"
        intro="Choisissez le rendez-vous qui vous correspond : vous parlerez directement au bon conseiller."
        duree={commune}
      />
      <section className="bg-surface pb-[90px] pt-12">
        <div className="mx-auto max-w-[960px] px-4 md:px-12">
          {groupe.conseil && (
            <>
              <Carte c={premier} duree={!commune} grande />
              <h2 className="mb-4 mt-10 font-condensed text-[22px] font-bold text-navy">Vous savez déjà ce que vous voulez</h2>
            </>
          )}
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
            {liste.map((c) => (
              <li key={c.id}>
                <Carte c={c} duree={!commune} />
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center font-sans text-[15px] text-navy/65">
            Vous préférez en parler d&apos;abord ? {whatsapp("Écrivez-nous sur WhatsApp")}
            . <Link href="/contact" className="underline underline-offset-4">Autres moyens de contact</Link>
          </p>
        </div>
      </section>
    </>
  );
}
