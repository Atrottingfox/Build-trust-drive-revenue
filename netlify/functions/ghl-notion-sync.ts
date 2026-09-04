/*
  Mirror GoHighLevel into the Notion "Client relations manager (GHL replica)" page.

  GHL is the source of truth and this only ever reads from it. Notion is the
  window, because the CRM screen an operator can actually sit in front of is the
  one they already have open, and GHL's own UI cannot be linked into a plan, a
  client page or a weekly cadence.

  Two kinds of column live in those tables and they are treated differently:

    machine owned   contacts, opportunities, tag and field inventory, workflow
                    publish state. Overwritten every run, no questions asked.
    hand owned      Meaning, Notes, What it does, Health, Set by, Written by,
                    Group, Trigger tag. Written by a person once and NEVER
                    touched again, or the first sync erases the reason anybody
                    built this page.

  So a new tag appearing in GHL creates a row with blank commentary, and a tag
  that already has commentary keeps it. That asymmetry is the whole design.

  Nothing is ever deleted. A contact removed in GHL keeps its Notion row and is
  reported, because silent disappearance is the failure mode that costs a day.
*/

import type { Handler } from "@netlify/functions";

const GHL_API = "https://services.leadconnectorhq.com";
const GHL_VERSION = "2021-07-28";
const NOTION_API = "https://api.notion.com/v1";
const NOTION_VERSION = "2022-06-28";

/*
  Database ids are constants rather than env vars on purpose. They are not
  secret, they never change, and a missing env var would turn a broken sync into
  a silent no-op, which is exactly the class of failure this page exists to
  surface.
*/
const DB = {
  contacts: "2ed85235-5e19-4444-b2cb-cb764475bb40",
  opportunities: "0c455c14-f823-4643-956c-5a21fabc9530",
  tags: "15ed8f22-2912-4e0c-8ca0-b2896d7ece2d",
  workflows: "4cf839e6-222e-4fa5-a5bd-9dc5f3dd80c6",
  customFields: "e0f6d4ad-58a7-4196-83ba-d7aa4acb89b0",
  applications: "d210b2eb-6dfb-82b6-9533-87eb1a256857",
};

const ghlHeaders = () => ({
  Authorization: `Bearer ${process.env.GHL_TOKEN}`,
  Version: GHL_VERSION,
  Accept: "application/json",
  "Content-Type": "application/json",
});

const notionHeaders = () => ({
  Authorization: `Bearer ${process.env.NOTION_API_KEY}`,
  "Notion-Version": NOTION_VERSION,
  "Content-Type": "application/json",
});

async function ghl(path: string): Promise<any> {
  const res = await fetch(`${GHL_API}${path}`, { headers: ghlHeaders() });
  if (!res.ok) throw new Error(`ghl ${res.status} on ${path.split("?")[0]}`);
  return res.json();
}

/*
  Notion rate limits at roughly three requests a second and answers a burst with
  a 429 rather than a queue. One retry with a pause covers it; a second failure
  is a real problem and should be reported, not absorbed.
*/
async function notion(path: string, init: RequestInit = {}): Promise<any> {
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await fetch(`${NOTION_API}${path}`, {
      ...init,
      headers: notionHeaders(),
    });
    if (res.status === 429) {
      await new Promise((r) => setTimeout(r, 1200));
      continue;
    }
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(
        `notion ${res.status} on ${path}: ${(body as any)?.message || ""}`.slice(0, 300)
      );
    }
    return body;
  }
  throw new Error(`notion rate limited twice on ${path}`);
}

// ── property builders ────────────────────────────────────────────────────
const text = (v: unknown) =>
  v == null || String(v).trim() === ""
    ? { rich_text: [] }
    : { rich_text: [{ text: { content: String(v).slice(0, 2000) } }] };

const title = (v: unknown) => ({
  title: [{ text: { content: String(v ?? "").slice(0, 2000) || "(no name)" } }],
});

const select = (v: unknown) =>
  v == null || String(v).trim() === "" ? { select: null } : { select: { name: String(v).slice(0, 100) } };

const number = (v: unknown) =>
  v == null || v === "" || isNaN(Number(v)) ? { number: null } : { number: Number(v) };

const checkbox = (v: unknown) => ({ checkbox: Boolean(v) });

const email = (v: unknown) => ({ email: v ? String(v) : null });

const phone = (v: unknown) => ({ phone_number: v ? String(v) : null });

/*
  Notion rejects a malformed url outright and takes the whole row with it. Live
  data has already produced "https://sdfgdfsgsdf" from a test submission, so the
  value is parsed before it is trusted and dropped rather than allowed to fail
  the record it belongs to.
*/
const url = (v: unknown) => {
  if (!v) return { url: null };
  try {
    const u = new URL(String(v));
    return { url: u.protocol === "http:" || u.protocol === "https:" ? u.href : null };
  } catch {
    return { url: null };
  }
};

/*
  GHL stores dates three ways depending on which system wrote them: an ISO
  string, epoch milliseconds as a number, or epoch milliseconds as a string.
  All three arrive in the same column.
*/
const date = (v: unknown, withTime = true) => {
  if (v == null || v === "") return { date: null };
  const raw = String(v);
  const d = /^\d{10,}$/.test(raw) ? new Date(Number(raw)) : new Date(raw);
  if (isNaN(d.getTime())) return { date: null };
  return { date: { start: withTime ? d.toISOString() : d.toISOString().slice(0, 10) } };
};

const relation = (ids: string[]) => ({ relation: ids.map((id) => ({ id })) });

// ── reading a whole Notion database ──────────────────────────────────────
async function allRows(dbId: string): Promise<any[]> {
  const out: any[] = [];
  let cursor: string | undefined;
  do {
    const body: any = await notion(`/databases/${dbId}/query`, {
      method: "POST",
      body: JSON.stringify({ page_size: 100, start_cursor: cursor }),
    });
    out.push(...(body.results || []));
    cursor = body.has_more ? body.next_cursor : undefined;
  } while (cursor);
  return out;
}

const plain = (prop: any): string =>
  (prop?.rich_text || prop?.title || []).map((t: any) => t.plain_text).join("").trim();

/*
  Create or update in one call. Notion has no upsert, so the caller supplies the
  existing page id when it already found one.
*/
async function upsert(dbId: string, pageId: string | undefined, properties: any) {
  if (pageId) {
    await notion(`/pages/${pageId}`, {
      method: "PATCH",
      body: JSON.stringify({ properties }),
    });
    return pageId;
  }
  const created: any = await notion(`/pages`, {
    method: "POST",
    body: JSON.stringify({ parent: { database_id: dbId }, properties }),
  });
  return created.id as string;
}

async function slack(message: string) {
  const hook = process.env.SLACK_WEBHOOK_URL;
  if (!hook) return;
  try {
    await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: message }),
    });
  } catch {
    /* an alert that fails must not take the sync down with it */
  }
}

export const handler: Handler = async () => {
  const loc = process.env.GHL_LOCATION_ID;
  const started = Date.now();

  if (!process.env.GHL_TOKEN || !loc || !process.env.NOTION_API_KEY) {
    await slack(":warning: GHL to Notion sync is not configured (GHL_TOKEN, GHL_LOCATION_ID or NOTION_API_KEY missing).");
    return { statusCode: 500, body: "not-configured" };
  }

  const created = { contacts: 0, opps: 0, tags: 0, workflows: 0, fields: 0, applications: 0 };
  const updated = { contacts: 0, opps: 0, workflows: 0, fields: 0, applications: 0 };
  const problems: string[] = [];

  try {
    // ── pull GHL ────────────────────────────────────────────────────────
    const [tagsRes, fieldsRes, workflowsRes, pipelinesRes] = await Promise.all([
      ghl(`/locations/${loc}/tags`),
      ghl(`/locations/${loc}/customFields`),
      ghl(`/workflows/?locationId=${loc}`),
      ghl(`/opportunities/pipelines?locationId=${loc}`),
    ]);

    const ghlTags: any[] = tagsRes?.tags || [];
    const ghlFields: any[] = fieldsRes?.customFields || [];
    const ghlWorkflows: any[] = workflowsRes?.workflows || [];
    const pipelines: any[] = pipelinesRes?.pipelines || [];

    const contacts: any[] = [];
    for (let page = 1; page <= 40; page++) {
      const body = await ghl(`/contacts/?locationId=${loc}&limit=100&page=${page}`);
      const batch: any[] = body?.contacts || [];
      contacts.push(...batch);
      if (batch.length < 100) break;
    }

    const opps: any[] = [];
    for (const p of pipelines) {
      let startAfterId: string | undefined;
      let startAfter: number | undefined;
      for (let guard = 0; guard < 40; guard++) {
        let path = `/opportunities/search?location_id=${loc}&pipeline_id=${p.id}&limit=100`;
        if (startAfterId) path += `&startAfterId=${startAfterId}&startAfter=${startAfter}`;
        const body = await ghl(path);
        const batch: any[] = body?.opportunities || [];
        opps.push(...batch);
        if (batch.length < 100) break;
        startAfterId = body?.meta?.startAfterId;
        startAfter = body?.meta?.startAfter;
        if (!startAfterId) break;
      }
    }

    /*
      An empty contact list means the token lost its scope or GHL had a moment.
      It does not mean the business lost every client, so stop rather than write
      an emptied mirror over a good one.
    */
    if (!contacts.length) {
      await slack(":rotating_light: GHL to Notion sync stopped: GHL returned zero contacts. Nothing was written. Check the token scopes.");
      return { statusCode: 500, body: "no-contacts" };
    }

    /*
      The daily canary is a real GHL contact created by canary.ts every night to
      prove an application still produces an email. It is not a person and it
      regenerates by design, so mirroring it means it returns every three hours
      no matter how often anybody clears it out. Filtered here rather than in
      Notion, because the only durable place to refuse a record is before it is
      written.

      Deliberately narrow. Sean's own test records carry a zz- tag but also
      carry real payment data, so a zz- tag is not sufficient grounds to drop a
      contact. Anything other than the canary is a judgement call and stays his.
    */
    const isCanary = (c: any) =>
      String(c.source || "").toLowerCase() === "daily canary" ||
      String(c.email || "").toLowerCase().startsWith("zz-canary");

    const people = contacts.filter((c) => !isCanary(c));

    const fieldName: Record<string, string> = Object.fromEntries(
      ghlFields.map((f) => [f.id, f.name])
    );
    const stageName = (pid: string, sid: string) =>
      (pipelines.find((p) => p.id === pid)?.stages || []).find((s: any) => s.id === sid)?.name || "";
    const pipelineName = (pid: string) => pipelines.find((p) => p.id === pid)?.name || "";

    // ── tags · inventory only, commentary untouched ─────────────────────
    const tagRows = await allRows(DB.tags);
    const tagId: Record<string, string> = {};
    for (const r of tagRows) tagId[plain(r.properties["Tag"])] = r.id;

    for (const t of ghlTags) {
      if (tagId[t.name]) continue;
      const id = await upsert(DB.tags, undefined, { Tag: title(t.name) });
      tagId[t.name] = id;
      created.tags++;
    }

    // ── custom fields · type and options only ───────────────────────────
    const fieldRows = await allRows(DB.customFields);
    const fieldRowByGhlId: Record<string, string> = {};
    for (const r of fieldRows) {
      const gid = plain(r.properties["GHL field ID"]);
      if (gid) fieldRowByGhlId[gid] = r.id;
    }
    for (const f of ghlFields) {
      const opts = (f.picklistOptions || f.options || []).join(" / ");
      const existing = fieldRowByGhlId[f.id];
      const props: any = {
        Field: title(f.name),
        "Field key": text(f.fieldKey),
        Type: select(f.dataType),
        "Dropdown options": text(opts),
        "GHL field ID": text(f.id),
      };
      await upsert(DB.customFields, existing, props);
      existing ? updated.fields++ : created.fields++;
    }

    // ── workflows · publish state only ──────────────────────────────────
    const wfRows = await allRows(DB.workflows);
    const wfByLink: Record<string, string> = {};
    for (const r of wfRows) {
      const link = r.properties["Open in GHL"]?.url || "";
      const id = link.split("/").pop();
      if (id) wfByLink[id] = r.id;
    }
    for (const w of ghlWorkflows) {
      const existing = wfByLink[w.id];
      const props: any = {
        Workflow: title(w.name),
        Status: select(w.status),
        Created: date(w.createdAt, false),
        "Last edited": date(w.updatedAt, false),
        "Open in GHL": url(
          `https://app.gohighlevel.com/v2/location/${loc}/automation/workflow/${w.id}`
        ),
      };
      await upsert(DB.workflows, existing, props);
      existing ? updated.workflows++ : created.workflows++;
    }

    // ── contacts · fully machine owned ──────────────────────────────────
    const contactRows = await allRows(DB.contacts);
    const contactRowByGhlId: Record<string, string> = {};
    for (const r of contactRows) {
      const gid = plain(r.properties["GHL contact ID"]);
      if (gid) contactRowByGhlId[gid] = r.id;
    }

    const notionContactId: Record<string, string> = {};

    for (const c of people) {
      const cf: Record<string, any> = {};
      for (const f of c.customFields || []) {
        const name = fieldName[f.id];
        if (name) cf[name] = f.value;
      }
      const name =
        [c.firstNameRaw || c.firstName, c.lastNameRaw || c.lastName].filter(Boolean).join(" ") ||
        c.contactName ||
        c.email;

      const props: any = {
        Name: title(name),
        Email: email(c.email),
        Phone: phone(c.phone),
        Company: text(c.companyName),
        Website: url(c.website),
        "Contact type": select(c.type),
        Source: text(c.source),
        Country: text(c.country),
        DND: checkbox(c.dnd),
        "Date added": date(c.dateAdded),
        "Date updated": date(c.dateUpdated),
        "GHL contact ID": text(c.id),
        "Open in GHL": url(
          `https://app.gohighlevel.com/v2/location/${loc}/contacts/detail/${c.id}`
        ),
        Tags: relation((c.tags || []).map((t: string) => tagId[t]).filter(Boolean)),
        "Annual revenue": select(cf["Annual revenue"]),
        "Whats broken": select(cf["Whats broken"]),
        "Operator status": select(cf["Operator status"]),
        "Can commit 30 days": select(cf["Can commit 30 days"]),
        "Primary offer": text(cf["Primary offer"]),
        "Audience size": text(cf["Audience size"]),
        "Channels active": text(cf["Channels active"]),
        "One thing to fix": text(cf["One thing to fix"]),
        "How did you hear": text(cf["How did you hear"]),
        "Location city": text(cf["Location city"]),
        "Operator name": text(cf["Operator name"]),
        "Operator email": email(cf["Operator email"] || null),
        "Ops person role": text(cf["Ops person role"]),
        "Client slug": text(cf["Client slug"]),
        "Journey trail": text(cf["Journey trail"]),
        "Hub last seen": date(cf["Hub last seen"]),
        "Brand day date": date(cf["Brand day date"], false),
        "Brand day when": text(cf["Brand day when"]),
        "Prep call when": text(cf["Prep call when"]),
        "Prep doc url": url(cf["Prep doc url"]),
        "Blackout dates": text(cf["Blackout dates"]),
        "Install start": date(cf["Install start"], false),
        "Hold expires": date(cf["Hold expires"], false),
        "Install signed at": date(cf["Install signed at"]),
        "Install signature name": text(cf["Install signature name"]),
        "Install terms version": text(cf["Install terms version"]),
        "Install payment count": number(cf["Install payment count"]),
        "Install payment 2 due": text(cf["Install payment 2 due"]),
        "Invoice URL": url(cf["Invoice URL"]),
        "Stripe customer id": text(cf["Stripe customer id"]),
        "Stripe payment intent": text(cf["Stripe payment intent"]),
      };

      try {
        const existing = contactRowByGhlId[c.id];
        const id = await upsert(DB.contacts, existing, props);
        notionContactId[c.id] = id;
        existing ? updated.contacts++ : created.contacts++;
      } catch (e: any) {
        problems.push(`contact ${name}: ${e.message}`);
      }
    }

    /*
      Applications · the seventeen questions the /builder form asks, and nothing
      else. A column here that never fills is a bug, not a question nobody
      answered, which is the whole point of mirroring the form exactly.

      Status, Decline Reason and Client Record are Sean's triage. Status is set
      to New once on creation and never written again, otherwise a row he has
      already reviewed would silently reset itself every three hours.
    */
    const isApplicant = (c: any) =>
      (c.tags || []).some((t: string) => t === "application-received" || t === "applied");

    const appRows = await allRows(DB.applications);
    const appRowByGhlId: Record<string, string> = {};
    for (const r of appRows) {
      const gid = plain(r.properties["GHL Contact ID"]);
      if (gid) appRowByGhlId[gid] = r.id;
    }

    for (const c of people.filter(isApplicant)) {
      const cf: Record<string, any> = {};
      for (const f of c.customFields || []) {
        const fname = fieldName[f.id];
        if (fname) cf[fname] = f.value;
      }
      const name =
        [c.firstNameRaw || c.firstName, c.lastNameRaw || c.lastName].filter(Boolean).join(" ") ||
        c.contactName ||
        c.email;

      /* GHL stores the channel checkboxes as one comma separated string. */
      const channels = String(cf["Channels active"] || "")
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean);

      const props: any = {
        Name: title(name),
        Email: email(c.email),
        Company: text(c.companyName),
        Website: url(c.website),
        Mobile: phone(c.phone),
        Based: text(cf["Location city"]),
        "Annual Revenue": select(cf["Annual revenue"]),
        "Primary Offer": text(cf["Primary offer"]),
        "Active Channels": { multi_select: channels.map((n) => ({ name: n.slice(0, 100) })) },
        "Audience Size": text(cf["Audience size"]),
        "Most Broken": select(cf["Whats broken"]),
        "Thing To Fix": text(cf["One thing to fix"]),
        "Content Ops Person": select(cf["Operator status"]),
        "Operator Name": text(cf["Operator name"]),
        "Operator Role": text(cf["Ops person role"]),
        "Can Commit A Day": select(cf["Can commit 30 days"]),
        "How Did You Hear": text(cf["How did you hear"]),
        Applied: date(c.dateAdded),
        "GHL Contact ID": text(c.id),
        "Open in GHL": url(
          `https://app.gohighlevel.com/v2/location/${loc}/contacts/detail/${c.id}`
        ),
      };

      const existingApp = appRowByGhlId[c.id];
      if (!existingApp) props.Status = select("New");

      try {
        await upsert(DB.applications, existingApp, props);
        existingApp ? updated.applications++ : created.applications++;
      } catch (e: any) {
        problems.push(`application ${name}: ${e.message}`);
      }
    }

    // ── opportunities · fully machine owned ─────────────────────────────
    const oppRows = await allRows(DB.opportunities);
    const oppRowByGhlId: Record<string, string> = {};
    for (const r of oppRows) {
      const gid = plain(r.properties["GHL opportunity ID"]);
      if (gid) oppRowByGhlId[gid] = r.id;
    }

    for (const o of opps) {
      const linked = notionContactId[o.contactId] || contactRowByGhlId[o.contactId];
      const props: any = {
        Opportunity: title(o.name),
        Pipeline: select(pipelineName(o.pipelineId)),
        Stage: select(stageName(o.pipelineId, o.pipelineStageId)),
        Status: select(o.status),
        Value: number(o.monetaryValue),
        Source: text(o.source),
        Created: date(o.createdAt),
        "Last updated": date(o.updatedAt),
        "GHL opportunity ID": text(o.id),
        "Open in GHL": url(
          `https://app.gohighlevel.com/v2/location/${loc}/opportunities/list`
        ),
        Contact: relation(linked ? [linked] : []),
      };
      try {
        const existing = oppRowByGhlId[o.id];
        await upsert(DB.opportunities, existing, props);
        existing ? updated.opps++ : created.opps++;
      } catch (e: any) {
        problems.push(`opportunity ${o.name}: ${e.message}`);
      }
    }

    /*
      A row in Notion whose GHL record is gone. Reported, never deleted, because
      the usual cause is a contact merge and the row still carries the history.
    */
    const liveIds = new Set(people.map((c) => c.id));
    const orphans = Object.keys(contactRowByGhlId).filter((id) => !liveIds.has(id));

    /*
      Silent when there is nothing to say. A sync that reports every quiet run
      trains everyone to ignore it, and then it reports a real failure into a
      channel nobody reads.
    */
    const newsworthy =
      created.contacts || created.opps || created.tags || created.workflows ||
      created.fields || created.applications || orphans.length || problems.length;

    if (newsworthy) {
      const lines = [`*GHL to Notion sync* · ${((Date.now() - started) / 1000).toFixed(1)}s`];
      if (created.contacts) lines.push(`• ${created.contacts} new contact(s)`);
      if (created.opps) lines.push(`• ${created.opps} new opportunity(s)`);
      if (created.applications) lines.push(`• ${created.applications} new application(s) to triage`);
      if (created.tags) lines.push(`• ${created.tags} new tag(s), commentary is blank and wants a line`);
      if (created.workflows) lines.push(`• ${created.workflows} new workflow(s)`);
      if (created.fields) lines.push(`• ${created.fields} new custom field(s)`);
      if (orphans.length) lines.push(`• ${orphans.length} Notion row(s) no longer in GHL, kept not deleted`);
      if (problems.length) lines.push(`• ${problems.length} row(s) failed: ${problems.slice(0, 3).join(" · ")}`);
      await slack(lines.join("\n"));
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true, created, updated, orphans: orphans.length, problems }),
    };
  } catch (e: any) {
    /*
      A 404 from Notion means the integration has not been added to the page.
      That is a one time click rather than a code fault, so it is named rather
      than left as a stack trace nobody can act on.
    */
    const hint = /notion 404/i.test(e.message)
      ? " The Notion integration is probably not connected to the page: open ••• on 'Client relations manager (GHL replica)', Connections, add it."
      : "";
    await slack(`:rotating_light: GHL to Notion sync failed: ${e.message}${hint}`);
    return { statusCode: 500, body: String(e.message) };
  }
};
