"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { campaignUtm } from "@/lib/forms/campaign";
import { GHL_EMBED_SCRIPT, lienCalendrier } from "@/lib/site/site";

const noSubscription = () => () => {};

/** Calendar address with the visit's utm_* only. */
function withCampaign(id: string): string {
  const url = new URL(lienCalendrier(id));
  for (const [k, v] of Object.entries(campaignUtm())) if (v) url.searchParams.set(k, v);
  return url.toString();
}

/**
 * GoHighLevel booking calendar in a frame, with its sizing script (once per
 * page). Only the visit's campaign (utm_*) goes in the address: never a name,
 * an e-mail or a phone number.
 */
export default function BookingFrame({ id, title }: { id: string; title: string }) {
  // Built in the browser only: the campaign is in this tab's storage, not on
  // the server (the server renders the loading state).
  const src = useSyncExternalStore(noSubscription, () => withCampaign(id), () => null);

  return (
    <>
      {src ? (
        <iframe
          id={id}
          src={src}
          title={title}
          scrolling="no"
          className="block min-h-[640px] w-full overflow-hidden border-0"
        />
      ) : (
        <div className="flex min-h-[640px] items-center justify-center font-sans text-[15px] text-navy/60" aria-live="polite">
          Chargement du calendrier…
        </div>
      )}
      <Script src={GHL_EMBED_SCRIPT} strategy="afterInteractive" />
    </>
  );
}
