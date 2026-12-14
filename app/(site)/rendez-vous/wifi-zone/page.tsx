import type { Metadata } from "next";
import Link from "next/link";
import { CalendarIcon, WhatsAppIcon } from "@/components/site/icons";
import { CALENDRIERS_WIFI, CONTACT } from "@/lib/site/site";

export const metadata: Metadata = {
  title: "Rendez-vous WiFi Zone : choisissez votre projet | Cherryz",
  description:
    "Étude de projet, Wi-Fi Zone clé en main, financement avec des investisseurs, investissement ou vente de tickets : réservez l'appel qui correspond à votre projet.",
};

// One page per WiFi Zone calendar; this page sends the visitor to the right one.
// The first calendar (project study) is the default for those who hesitate.
export default function RendezVousWifiZone() {
  const [conseil, ...autres] = CALENDRIERS_WIFI;
  return (
    <>
      <header className="relative overflow-hidden bg-navy-deep pb-[60px] pt-[150px]">
        <div
          className="absolute bottom-0 right-0 top-0 z-0 w-[42%] opacity-90"
          style={{ background: "linear-gradient(135deg,rgba(160,4,45,.9),rgba(125,3,35,.82))", clipPath: "polygon(42% 0,100% 0,100% 100%,14% 100%)" }}
        />
        <div className="relative z-[1] mx-auto max-w-[1280px] px-6 md:px-12">
          <div className="mb-[22px] inline-flex items-center gap-[9px] rounded-full border border-white/[0.22] bg-white/[0.04] px-[15px] py-2">
            <span className="inline-block h-[7px] w-[7px] rounded-full bg-accent-pink shadow-[0_0_10px_1px_#e11d63]" />
            <span className="font-condensed text-[12.5px] font-semibold tracking-[1.6px] text-white/90">
              RENDEZ-VOUS · WIFI ZONE
            </span>
          </div>
          <h1 className="m-0 max-w-[760px] font-condensed text-[clamp(38px,5.4vw,60px)] font-bold leading-[0.98] tracking-[-0.4px] text-white">
            Quel est votre projet ?
          </h1>
          <p className="mt-[18px] max-w-[600px] font-sans text-[18px] leading-[1.55] text-white/[0.78]">
            Choisissez le rendez-vous qui vous correspond : vous parlerez directement
            au bon conseiller.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 font-condensed text-[16px] font-semibold tracking-[0.4px] text-white/90">
            <CalendarIcon className="text-[18px]" /> 30 min · gratuit et sans engagement
          </p>
        </div>
      </header>

      <section className="bg-surface pb-[90px] pt-12">
        <div className="mx-auto max-w-[960px] px-4 md:px-12">
          <Link
            href={`/rendez-vous/${conseil.slug}`}
            className="group block rounded-[20px] border-2 border-cherry-alt bg-white p-6 shadow-[0_30px_60px_-44px_rgba(16,27,40,.5)] transition-colors hover:bg-cherry-alt/[0.03] sm:p-8"
          >
            <span className="font-condensed text-[13px] font-semibold tracking-[1.4px] text-cherry-alt">
              VOUS HÉSITEZ ? COMMENCEZ ICI
            </span>
            <span className="mt-2 block text-balance font-condensed text-[26px] font-bold leading-[1.1] text-navy">
              {conseil.titre}
            </span>
            <span className="mt-2 block font-sans text-[16px] leading-[1.55] text-navy/70">{conseil.pourQui}</span>
            <span className="mt-4 inline-block font-condensed text-[17px] font-bold text-cherry-alt group-hover:underline">
              Choisir un créneau →
            </span>
          </Link>

          <h2 className="mb-4 mt-10 font-condensed text-[22px] font-bold text-navy">
            Vous savez déjà ce que vous voulez
          </h2>
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
            {autres.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/rendez-vous/${c.slug}`}
                  className="group flex h-full flex-col rounded-[16px] border border-navy/[0.1] bg-white p-6 transition-colors hover:border-cherry-alt"
                >
                  <span className="text-balance font-condensed text-[21px] font-bold leading-[1.15] text-navy">{c.titre}</span>
                  <span className="mt-2 flex-1 font-sans text-[15.5px] leading-[1.55] text-navy/70">{c.pourQui}</span>
                  <span className="mt-4 font-condensed text-[16px] font-bold text-cherry-alt group-hover:underline">
                    Choisir un créneau →
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-center font-sans text-[15px] text-navy/65">
            Vous préférez en parler d&apos;abord ?{" "}
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-navy underline underline-offset-4">
              <WhatsAppIcon className="h-4 w-4 text-[#128c4a]" /> Écrivez-nous sur WhatsApp
            </a>
            . <Link href="/contact" className="underline underline-offset-4">Autres moyens de contact</Link>
          </p>
        </div>
      </section>
    </>
  );
}
