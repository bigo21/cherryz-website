import { CalendarIcon } from "@/components/site/icons";
import type { Calendrier, Groupe } from "@/lib/site/site";
import CalendarLink from "./CalendarLink";

function Carte({ c, grande }: { c: Calendrier; grande?: boolean }) {
  return (
    <CalendarLink
      id={c.id}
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
      <span className="mt-4 inline-flex flex-wrap items-center gap-x-3 gap-y-1 font-condensed text-[16px] font-bold text-cherry-alt">
        <span className="group-hover:underline">Choisir un créneau ↗</span>
        <span className="inline-flex items-center gap-1 font-semibold text-navy/55">
          <CalendarIcon className="text-[15px]" /> {c.duree}
        </span>
      </span>
    </CalendarLink>
  );
}

/**
 * Buttons to an offer's booking calendars (GROUPES in lib/site/site.ts), each
 * opening the calendar in a new tab. With `conseil`, the first one is shown
 * large as the default for visitors who hesitate. `etroit`: one column.
 */
export default function CalendarChoices({ groupe, etroit }: { groupe: Groupe; etroit?: boolean }) {
  const [premier, ...autres] = groupe.calendriers;
  const liste = groupe.conseil ? autres : groupe.calendriers;
  return (
    <div>
      {groupe.conseil && premier && (
        <>
          <Carte c={premier} grande />
          {liste.length > 0 && (
            <h3 className="mb-4 mt-10 font-condensed text-[22px] font-bold text-navy">Vous savez déjà ce que vous voulez</h3>
          )}
        </>
      )}
      <ul className={`m-0 grid list-none grid-cols-1 gap-4 p-0 ${etroit ? "" : "sm:grid-cols-2"}`}>
        {liste.map((c) => (
          <li key={c.id}>
            <Carte c={c} />
          </li>
        ))}
      </ul>
    </div>
  );
}
