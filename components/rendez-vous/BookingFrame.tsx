"use client";

import { useState, useSyncExternalStore } from "react";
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

/** Frames shown since the page was loaded: each one gets its own id. */
let shown = 0;

type IframeResize = (options: Record<string, unknown>, target: HTMLIFrameElement) => void;
const resizer = () =>
  typeof window === "undefined" ? undefined : (window as unknown as { iFrameResize?: IframeResize }).iFrameResize;

/**
 * Sizes the frame to the calendar. form_embed.js does it by itself only for
 * the frames present when it first runs: after an in-site navigation (a link,
 * the back button) the script is already there and ignores the new frame,
 * which stays cut. Its resizer (window.iFrameResize) is then called here, with
 * the options form_embed.js uses, but only for a frame shown once the script
 * had run: calling it for the first frame too would clash with the script's own
 * set-up, which then leaves that frame unsized.
 */
function size(frame: HTMLIFrameElement) {
  const resize = resizer();
  if (typeof resize !== "function") return;
  try {
    resize(
      { log: false, checkOrigin: false, heightCalculationMethod: "offset", autoResize: true, sizeWidth: false, sizeHeight: true },
      frame,
    );
  } catch {
    // Left to form_embed.js; the link under the frame stays available.
  }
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
  // The resizer keeps every id it has seen, even once its frame is gone, and
  // ignores a new frame that reuses one.
  const [frameId] = useState(() => `${id}-${++shown}`);
  // Read when the frame appears, not when it loads: the script may arrive in between.
  const [scriptRanBefore] = useState(() => typeof resizer() === "function");

  return (
    <>
      {src ? (
        <iframe
          id={frameId}
          src={src}
          title={title}
          scrolling="no"
          onLoad={scriptRanBefore ? (e) => size(e.currentTarget) : undefined}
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
