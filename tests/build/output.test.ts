// @vitest-environment node
// Checks the finished files in dist/. Run `npm run build` first.
import { lstatSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { expect, it } from "vitest";
import { copy } from "../../src/content";
import { header } from "../../src/extended";

const files = readdirSync("dist", { recursive: true, withFileTypes: true }).map((entry) =>
  path.join(entry.parentPath, entry.name),
);
const html = readFileSync("dist/index.html", "utf8");

it("contains the page text before any JavaScript runs", () => {
  expect(html).toContain(copy.approach.body);
  expect(html).toContain(header.signInUrl);
});

// The live server only runs scripts and styles that are files of this site, so
// anything inline or loaded from elsewhere would be blocked there.
it("has no inline scripts, inline handlers or style blocks", () => {
  const scripts = [...html.matchAll(/<script\b([^>]*)>/g)].map((match) => match[1]);
  expect(scripts.length).toBeGreaterThan(0);
  for (const script of scripts) expect(script).toMatch(/\ssrc="\/[^/]/);
  expect(html).not.toMatch(/<style\b/);
  expect(html).not.toMatch(/<[^>]+\son[a-z]+="/);
});

// The live server refuses a build with any of these, and keeps the old one.
it("has only plain files and folders, none of them hidden", () => {
  for (const file of files) {
    const stat = lstatSync(file);
    expect(stat.isFile() || stat.isDirectory(), file).toBe(true);
    expect(path.basename(file).startsWith("."), file).toBe(false);
  }
});
