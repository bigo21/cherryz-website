import { Resend } from "resend";
import { notStoredBanner, sendEmail } from "./send";
import { CALENDRIER_DIAGNOSTIC, GROUPES, lienCalendrier } from "@/lib/site/site";

export interface ContactPayload {
  full_name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  besoin?: string | null;
  message?: string | null;
}

const FROM = process.env.RESEND_FROM ?? "Cherryz <onboarding@resend.dev>";
const NOTIFY_TO = process.env.QUOTE_NOTIFY_EMAIL ?? "support@cherryz.tech";
const CHERRY = "#a2032d";
const NAVY = "#101b28";

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function teamHtml(p: ContactPayload, notStored?: string): string {
  const row = (k: string, v: string | null | undefined) =>
    v ? `<tr><td style="padding:9px 14px;border-bottom:1px solid #eceef1;font-size:13px;color:#6b7280;width:38%">${esc(k)}</td><td style="padding:9px 14px;border-bottom:1px solid #eceef1;font-size:14px;color:${NAVY};font-weight:600">${esc(v)}</td></tr>` : "";
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;background:#f6f5f3;padding:24px">
    <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden">
      <div style="background:${NAVY};padding:20px 24px">
        <span style="display:inline-block;background:${CHERRY};color:#fff;font-size:12px;letter-spacing:1px;font-weight:700;padding:5px 12px;border-radius:100px">NOUVEAU MESSAGE</span>
        <h1 style="margin:10px 0 0;color:#fff;font-size:20px">Contact : ${esc(p.besoin ?? "Général")}</h1>
      </div>${notStored ? notStoredBanner(notStored) : ""}
      <div style="padding:20px 24px">
        <table style="width:100%;border-collapse:collapse">
          ${row("Nom", p.full_name)}${row("Email", p.email)}${row("Téléphone", p.phone)}${row("Entreprise", p.company)}${row("Besoin", p.besoin)}
        </table>
        ${p.message ? `<h2 style="font-size:13px;color:#9aa2ad;margin:18px 0 6px">Message</h2><p style="font-size:14px;color:${NAVY};white-space:pre-wrap;line-height:1.5">${esc(p.message)}</p>` : ""}
      </div>
    </div>
  </div>`;
}

/** Booking calendar matching the need chosen in the form (Internet by default).
 *  WiFi Zone: its general calendar (project study), the one shown first on the site. */
const calendrierPour = (besoin?: string | null) =>
  lienCalendrier(besoin === "WiFi Zone" ? GROUPES.wifiZone.calendriers[0].id : CALENDRIER_DIAGNOSTIC);

function prospectHtml(firstName: string, besoin?: string | null): string {
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;background:#f6f5f3;padding:24px">
    <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden">
      <div style="background:${NAVY};padding:24px"><h1 style="margin:0;color:#fff;font-size:22px">Merci ${esc(firstName) || ""} !</h1></div>
      <div style="padding:24px;color:${NAVY};font-size:15px;line-height:1.6">
        <p style="margin:0 0 16px">Nous avons bien reçu votre message. Notre équipe vous recontacte <strong>sous 24h</strong>.</p>
        <p style="margin:0 0 16px">Pour aller plus vite, vous pouvez aussi <a href="${calendrierPour(besoin)}" style="color:${CHERRY}">réserver un créneau en ligne</a>.</p>
        <p style="margin:20px 0 0;font-weight:700;color:${CHERRY}">Cherryz — Vous connecte !</p>
      </div>
    </div>
  </div>`;
}

/**
 * Best-effort: never fail the submission on an email error. `notStored`: why the
 * database did not store the message, the team's e-mail being then its backup
 * copy. Returns whether the team's e-mail was accepted.
 */
export async function sendContactEmails(p: ContactPayload, notStored?: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[contact] RESEND_API_KEY not set: skipping emails.");
    return false;
  }
  const resend = new Resend(apiKey);
  const firstName = (p.full_name ?? "").trim().split(" ")[0] ?? "";

  const received = await sendEmail(resend, "[contact] team", {
    from: FROM,
    to: NOTIFY_TO,
    replyTo: p.email,
    subject: `${notStored ? "[NON ENREGISTRÉ] " : ""}Nouveau message contact : ${p.besoin ?? "Général"} (${p.full_name})`,
    html: teamHtml(p, notStored),
  });
  if (received || !notStored) {
    await sendEmail(resend, "[contact] prospect", {
      from: FROM,
      to: p.email,
      subject: "Nous avons bien reçu votre message | Cherryz",
      html: prospectHtml(firstName, p.besoin),
    });
  }
  return received;
}
