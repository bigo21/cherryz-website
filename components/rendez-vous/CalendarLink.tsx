"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { campaignUtm } from "@/lib/forms/campaign";
import { lienCalendrier } from "@/lib/site/site";

const noSubscription = () => () => {};

/** Calendar address with the visit's utm_* only. */
function withCampaign(id: string): string {
  const url = new URL(lienCalendrier(id));
  for (const [k, v] of Object.entries(campaignUtm())) if (v) url.searchParams.set(k, v);
  return url.toString();
}

/**
 * Link to a GoHighLevel booking calendar, opened in a new tab. Only the visit's
 * campaign (utm_*) is added to the address: never a name, an e-mail or a phone
 * number. The server renders the bare link; the browser adds the campaign.
 */
export default function CalendarLink({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  const href = useSyncExternalStore(noSubscription, () => withCampaign(id), () => lienCalendrier(id));
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (s&apos;ouvre dans un nouvel onglet)</span>
    </a>
  );
}
