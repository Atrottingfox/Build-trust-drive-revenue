import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/*
  The personal video pages (/v/<slug>) must only be found by the person Sean
  sends the link to (Sean, 10 Dec). Two ways that quietly breaks:

  - Something in src imports the list statically. The whole list then ships in
    the page's JavaScript, and anyone holding one link can read every name.
    Only the dev-only dynamic import in PersonalVideo.tsx is allowed.
  - Someone adds /v/ back to robots.txt. Google then never reads the noindex
    header, and a link posted in public can be listed with the person's name.
*/

const root = join(__dirname, "..");

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? files(p) : [p];
  });
}

describe("personal video pages stay unlisted", () => {
  it("nothing in src statically imports the video list", () => {
    const offenders = files(join(root, "src"))
      .filter((p) => /\.(tsx?|jsx?)$/.test(p) && !p.endsWith("personal-videos.ts"))
      .filter((p) => /^\s*import\s[^(]*['"][^'"]*personal-videos['"]/m.test(readFileSync(p, "utf8")));
    expect(offenders).toEqual([]);
  });

  it("the page only loads the list in vite dev", () => {
    const page = readFileSync(join(root, "src/pages/PersonalVideo.tsx"), "utf8");
    expect(page).toMatch(/if \(!import\.meta\.env\.DEV[^)]*\) return;\s*import\('\.\.\/content\/personal-videos'\)/);
  });

  it("robots.txt does not disallow /v/", () => {
    const robots = readFileSync(join(root, "public/robots.txt"), "utf8");
    expect(robots).not.toMatch(/^Disallow:\s*\/v\b/m);
  });

  it("every /v/ response is noindex", () => {
    expect(readFileSync(join(root, "netlify.toml"), "utf8")).toMatch(/for = "\/v\/\*"[\s\S]{0,80}X-Robots-Tag = "noindex/);
    expect(readFileSync(join(root, "netlify/edge-functions/personal-video.ts"), "utf8")).toMatch(/X-Robots-Tag/);
  });
});

/* Sean, 10 Dec: Slack has to say when they press play and how much of the
   video they watched. Skipping ahead must not count as watching. */
describe("video watching reaches Slack", () => {
  it("play and watched lines", async () => {
    const posted: string[] = [];
    const realFetch = globalThis.fetch;
    globalThis.fetch = (async (_u: unknown, o: { body: string }) => {
      posted.push(JSON.parse(o.body).text);
      return new Response("ok");
    }) as unknown as typeof fetch;
    process.env.SLACK_WEBHOOK_VISITS = "https://hooks.slack.test/x";
    try {
      const { handler } = await import("../netlify/functions/page-visit");
      const base = { visitId: "abc12345", path: "/v/jay", title: "Jay" };
      const call = (b: object) => handler({ httpMethod: "POST", headers: {}, body: JSON.stringify(b) } as never, {} as never);
      await call({ ...base, kind: "play" });
      await call({ ...base, kind: "summary", seconds: 15, scroll: 0, clicks: [], video: { watched: 13, furthest: 123, duration: 331 } });
      await call({ ...base, kind: "summary", seconds: 22, scroll: 0, clicks: [], video: { watched: 0, furthest: 0, duration: 331 } });
    } finally {
      globalThis.fetch = realFetch;
    }
    expect(posted[0]).toContain("pressed play on the video");
    expect(posted[1]).toContain("watched 13s of 5m 31s (4%), skipped ahead as far as 2m 03s");
    expect(posted[2]).toContain("did not watch the video");
  });
});
