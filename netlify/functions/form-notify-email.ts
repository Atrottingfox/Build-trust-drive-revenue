import type { Handler } from "@netlify/functions";
import crypto from "node:crypto";
import { findOrCreateByEmail, sendEmail } from "./_ghl";

/*
  A client saved a form on contentengine.live, emailed to Sean.
  Sean, 18 Dec 2026, on a group advisory form: "i should be getting an email
  when this comes through".

  POST, header x-call-context-key: <CALL_CONTEXT_SECRET>
  { client, form, lines: [{ label, value }], url, preview? }  ->  { sent, reason? }
  It only ever goes to Sean. The caller cannot choose who gets it.
*/

const TO = "sean@atrottingfox.com.au";
const safeEqual = (a: string, b: string) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] as string));
const reply = (statusCode: number, body: unknown) => ({ statusCode, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") return reply(405, { error: "POST only" });
  const secret = process.env.CALL_CONTEXT_SECRET || "";
  if (!secret) return reply(503, { sent: false, reason: "not configured" });
  if (!safeEqual(String(event.headers["x-call-context-key"] || ""), secret)) return reply(401, { error: "unauthorised" });

  let b: any = {};
  try { b = JSON.parse(event.body || "{}"); } catch { return reply(400, { error: "bad json" }); }
  const client = String(b.client || "").trim().slice(0, 80);
  const form = String(b.form || "").trim().slice(0, 60);
  const lines: { label: string; value: string }[] = (Array.isArray(b.lines) ? b.lines : [])
    .map((l: any) => ({ label: String(l?.label || "").trim().slice(0, 80), value: String(l?.value || "").trim().slice(0, 2000) }))
    .filter((l: { label: string; value: string }) => l.label && l.value).slice(0, 20);
  const url = /^https:\/\/contentengine\.live\//.test(String(b.url || "")) ? String(b.url) : "https://contentengine.live/";
  if (!client || !form) return reply(400, { sent: false, reason: "client and form needed" });

  const subject = `${client}: ${form}`;
  const text = [`${client} saved their ${form}.`, ...lines.map((l) => `${l.label}: ${l.value}`), url].join("\n");
  if (b.preview) return reply(200, { subject, text, to: TO });

  const token = process.env.GHL_TOKEN;
  const location = process.env.GHL_LOCATION_ID;
  if (!token || !location) return reply(503, { sent: false, reason: "not configured" });
  const contactId = await findOrCreateByEmail(token, location, TO, { firstName: "Sean" });
  if (!contactId) return reply(200, { sent: false, reason: "no GHL contact" });
  const html = [
    `<p>${esc(client)} saved their ${esc(form)}.</p>`,
    ...lines.map((l) => `<p><strong>${esc(l.label)}</strong><br>${esc(l.value).replace(/\n/g, "<br>")}</p>`),
    `<p><a href="${esc(url)}">Open ${esc(client)}</a></p>`,
  ].join("");
  const { sent, reason } = await sendEmail(token, contactId, subject, html);
  console.log("form-notify-email", sent ? "sent" : `not sent: ${reason}`);
  return reply(200, { sent, reason });
};
