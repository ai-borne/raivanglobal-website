// @vitest-environment node
import { existsSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";

const SITE = "https://raivanglobal.com";
const html = readFileSync("index.html", "utf8");
const attribute = (pattern: RegExp) => html.match(pattern)?.[1];

it("names the live site as the page's address", () => {
  expect(attribute(/property="og:url" content="([^"]+)"/)).toBe(`${SITE}/`);
  expect(attribute(/rel="canonical" href="([^"]+)"/)).toBe(`${SITE}/`);
});

it("uses a preview image that this site really serves", () => {
  const image = attribute(/property="og:image" content="([^"]+)"/)!;
  expect(image.startsWith(`${SITE}/`)).toBe(true);
  expect(existsSync(`public${new URL(image).pathname}`)).toBe(true);
});

it("no longer mentions the Vercel preview", () => {
  expect(html).not.toContain("vercel");
});
