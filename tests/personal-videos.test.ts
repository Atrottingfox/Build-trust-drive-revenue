import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { isVideoPath, videoSlugFromPath } from "../src/lib/videoPath";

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

  /* Sean, 11 Dec: authorityengine.com.au/todelete, no /v/. The edge function
     must be told about the address or the page gets no entry and reads
     "no longer active". */
  it("the top level video page is wired end to end", () => {
    expect(videoSlugFromPath("/todelete")).toBe("todelete");
    expect(videoSlugFromPath("/todelete/")).toBe("todelete");
    expect(videoSlugFromPath("/v/jay")).toBe("jay");
    expect(videoSlugFromPath("/brand-day")).toBeNull();
    expect(isVideoPath("/")).toBe(false);
    expect(readFileSync(join(root, "netlify/edge-functions/personal-video.ts"), "utf8")).toMatch(/path: \["\/v\/\*", "\/todelete"\]/);
    expect(readFileSync(join(root, "src/App.tsx"), "utf8")).toMatch(/path="\/todelete" element={<PersonalVideo slug="todelete" \/>}/);
  });
});
