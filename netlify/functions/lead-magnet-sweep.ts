import type { Handler } from "@netlify/functions";
import { connectLambda, getStore } from "@netlify/blobs";
import { addTags, getTags } from "./_ghl";

/*
  Lead magnet signups who never pressed play (Sean, 12 Dec 2026). Hourly.

  lead-magnet.ts records each signup in the "lead-magnets" blob store. Once a record is
  24 hours old this reads the contact's tags: no <slug>-watched-25 means they never got
  going, so it adds <slug>-not-watched-24h. GHL sends the nudge email on that tag (code
  writes tags, GHL sends emails). Each record is checked once, then deleted.
*/

const DAY = 24 * 60 * 60 * 1000;

export const handler: Handler = async (event) => {
  const token = process.env.GHL_TOKEN;
  if (!token) return { statusCode: 200, body: "no GHL token" };
  connectLambda(event as any);
  const store = getStore("lead-magnets");
  const { blobs } = await store.list();
  let tagged = 0;
  let checked = 0;
  for (const { key } of blobs) {
    const r = (await store.get(key, { type: "json" }).catch(() => null)) as { slug: string; id: string; at: number } | null;
    if (!r) { await store.delete(key); continue; }
    if (Date.now() - r.at < DAY) continue;
    checked++;
    const tags = await getTags(token, r.id).catch(() => [] as string[]);
    if (!tags.some((t) => t.startsWith(`${r.slug}-watched-`))) {
      await addTags(token, r.id, [`${r.slug}-not-watched-24h`]);
      tagged++;
    }
    await store.delete(key);
  }
  return { statusCode: 200, body: JSON.stringify({ checked, tagged }) };
};
