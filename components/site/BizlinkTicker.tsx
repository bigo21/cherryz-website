"use client";

import Link from "next/link";
import { offerUnits, useOfferSecondsLeft } from "@/components/bizlink/Countdown";
import { BIZLINK } from "@/lib/site/site";

/** Height of the band, also kept free above the page by SiteNav. */
export const TICKER_HEIGHT = 36;

const MESSAGES = [
  "BizLink · Offre de lancement",
  "L'Internet professionnel par onde radio",
  "75 000 XAF par mois",
  "Jusqu'à 250 Mbps",
  "Écoles, microfinances et hôtels 1 à 2 étoiles",
];

/** One run of the messages; repeated so the loop has no gap on wide screens. */
function Run({ hidden }: { hidden?: boolean }) {
  return (
    <span aria-hidden={hidden || undefined} className="flex flex-none items-center">
      {[0, 1].map((r) =>
        MESSAGES.map((m) => (
          <span key={`${r}-${m}`} className="flex items-center whitespace-nowrap">
            <span className="px-5">{m}</span>
            <span className="h-[5px] w-[5px] rounded-full bg-white/50" />
          </span>
        )),
      )}
    </span>
  );
}

/**
 * Scrolling BizLink advert above the header, with the offer's countdown (the
 * same as on the BizLink page). The whole band links to the BizLink page.
 */
export default function BizlinkTicker() {
  const left = useOfferSecondsLeft();
  const [j, h, m, s] = offerUnits(left);

  return (
    <Link
      href={BIZLINK.href}
      aria-label="BizLink, offre de lancement à 75 000 XAF par mois : découvrir l'offre"
      className="group flex items-stretch overflow-hidden bg-cherry-alt font-condensed text-[14px] font-semibold tracking-[0.4px] text-white"
      style={{ height: TICKER_HEIGHT }}
    >
      <span aria-hidden="true" className="relative flex min-w-0 flex-1 items-center overflow-hidden">
        <span className="flex w-max animate-marquee-l group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          <Run />
          <Run hidden />
        </span>
      </span>
      <span
        aria-hidden="true"
        className={`flex flex-none items-center gap-2 bg-cherry-deep px-3 sm:px-5 ${left === null ? "invisible" : ""}`}
      >
        <span className="hidden sm:inline text-white/80">Fin de l&apos;offre dans</span>
        <span className="tabular-nums">
          {j}j {h}:{m}:{s}
        </span>
        <span className="hidden md:inline group-hover:underline">· Découvrir →</span>
      </span>
    </Link>
  );
}
