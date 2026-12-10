import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { handler } from "../netlify/functions/page-visit";

/* Sean, 10 Dec: one Slack line per /v/ visit, how much and at what speed. */

const OLD_FETCH = globalThis.fetch;
let posted: string[] = [];

beforeEach(() => {
  posted = [];
  process.env.SLACK_WEBHOOK_URL = "https://hooks.slack.test/x";
  globalThis.fetch = (async (_u: string, init: any) => {
    posted.push(JSON.parse(init.body).text);
    return new Response("ok");
  }) as typeof fetch;
});
afterEach(() => {
  globalThis.fetch = OLD_FETCH;
  delete process.env.SLACK_WEBHOOK_URL;
});

const call = (body: Record<string, unknown>) =>
  (handler as any)({ httpMethod: "POST", body: JSON.stringify(body), headers: { "user-agent": "iPhone" } });

const base = { path: "/v/nick-sinclair", title: "Nick Sinclair", visitId: "abc123", visitNumber: 1, kind: "summary", seconds: 140 };

describe("video page visit line", () => {
  it("says how much they watched and the speed", async () => {
    await call({ ...base, video: { started: true, watched: 95, furthest: 98, duration: 131, rate: 1.5, speeds: [1, 1.5], ended: false } });
    expect(posted).toHaveLength(1);
    expect(posted[0]).toContain("Nick Sinclair watched 1m 35s of 2m 11s (73%)");
    expect(posted[0]).toContain("speed 1.5x");
    expect(posted[0]).toContain("first visit");
  });
  it("flags a visit with no play", async () => {
    await call({ ...base, seconds: 4, video: { started: false, watched: 0, furthest: 0, duration: 131, rate: 1, speeds: [1], ended: false } });
    expect(posted[0]).toContain("Nick Sinclair opened their video page and did NOT press play");
  });
  it("says when they finished", async () => {
    await call({ ...base, video: { started: true, watched: 131, furthest: 131, duration: 131, rate: 1, speeds: [1], ended: true } });
    expect(posted[0]).toContain("watched to the END");
    expect(posted[0]).toContain("at 1x");
  });
});
