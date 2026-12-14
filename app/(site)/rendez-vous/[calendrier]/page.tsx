import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookingFrame from "@/components/rendez-vous/BookingFrame";
import { CalendarIcon, WhatsAppIcon } from "@/components/site/icons";
import { CALENDRIERS, CONTACT, RDV, lienCalendrier, lireCalendrier } from "@/lib/site/site";

// Only the calendars listed in lib/site/site.ts have a page.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(CALENDRIERS).map((calendrier) => ({ calendrier }));
}

export async function generateMetadata({ params }: { params: Promise<{ calendrier: string }> }): Promise<Metadata> {
  const cal = lireCalendrier((await params).calendrier);
  return cal
    ? { title: `${cal.titre} : réserver un créneau | Cherryz`, description: cal.intro }
    : {};
}

export default async function RendezVous({ params }: { params: Promise<{ calendrier: string }> }) {
  const cal = lireCalendrier((await params).calendrier);
  if (!cal) notFound();
  const wifi = Boolean(cal.pourQui);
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
              RENDEZ-VOUS · {cal.offre.toUpperCase()}
            </span>
          </div>
          <h1 className="m-0 font-condensed text-[clamp(38px,5.4vw,60px)] font-bold leading-[0.98] tracking-[-0.4px] text-white">
            {cal.titre}
          </h1>
          <p className="mt-[18px] max-w-[600px] font-sans text-[18px] leading-[1.55] text-white/[0.78]">
            {cal.intro}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 font-condensed text-[16px] font-semibold tracking-[0.4px] text-white/90">
            <CalendarIcon className="text-[18px]" /> {cal.duree ? `${cal.duree} · ` : ""}gratuit et sans engagement
          </p>
          {wifi && (
            <p className="mt-3">
              <Link href={RDV.wifi} className="font-sans text-[15px] text-white/70 underline underline-offset-4 hover:text-white">
                ← Choisir un autre rendez-vous WiFi Zone
              </Link>
            </p>
          )}
        </div>
      </header>

      <section className="bg-surface pb-[90px] pt-12">
        <div className="mx-auto max-w-[960px] px-4 md:px-12">
          <div className="overflow-hidden rounded-[20px] border border-navy/[0.08] bg-white p-2 shadow-[0_30px_60px_-44px_rgba(16,27,40,.5)] sm:p-4">
            {cal.id ? (
              <BookingFrame id={cal.id} title={`Calendrier : ${cal.titre}`} />
            ) : (
              <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 px-6 text-center">
                <CalendarIcon className="text-[40px] text-cherry-alt" />
                <p className="m-0 font-condensed text-[24px] font-bold text-navy">
                  La réservation en ligne arrive bientôt.
                </p>
                <p className="m-0 max-w-[460px] font-sans text-[16px] leading-[1.55] text-navy/70">
                  En attendant, écrivez-nous sur WhatsApp : nous fixons le rendez-vous avec vous.
                </p>
              </div>
            )}
          </div>
          <p className="mt-6 text-center font-sans text-[15px] text-navy/65">
            {cal.id && (
              <>
                Le calendrier ne s&apos;affiche pas ?{" "}
                <a href={lienCalendrier(cal.id)} target="_blank" rel="noopener noreferrer" className="font-semibold text-cherry-alt underline underline-offset-4">
                  Ouvrir le calendrier
                </a>{" "}
                ou{" "}
              </>
            )}
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-navy underline underline-offset-4">
              <WhatsAppIcon className="h-4 w-4 text-[#128c4a]" /> {cal.id ? "écrivez-nous" : "Écrivez-nous"} sur WhatsApp
            </a>
            . <Link href="/contact" className="underline underline-offset-4">Autres moyens de contact</Link>
          </p>
        </div>
      </section>
    </>
  );
}
