import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { getAllPosts } from "../blog";
import { TEMPLATES } from "../../content/templates";

const PUBLIC = path.join(process.cwd(), "public");
const posts = getAllPosts();
const post = (slug: string) => posts.find((p) => p.slug === slug)!;

test("flyer guide: every flyer is offered with its files, and the page has its own cover", () => {
  const t = TEMPLATES.find((x) => x.id === "real-estate-flyer-templates")!;
  assert.deepEqual(t.designs!.map((d) => d.files[0].href), ["just-listed", "for-sale", "price-improved", "just-sold"].map((k) => "/downloads/" + k + "-flyer-template.pdf"));
  const p = post("real-estate-flyer-templates");
  for (const d of t.designs!) {
    assert.ok(fs.existsSync(path.join(PUBLIC, d.preview.src)), d.preview.src);
    for (const f of d.files) {
      assert.ok(p.content.includes('href="' + f.href + '" download'), f.href);
      assert.ok(fs.existsSync(path.join(PUBLIC, f.href)), f.href);
    }
  }
  assert.ok(fs.existsSync(path.join(PUBLIC, p.coverImage)));
  assert.equal(posts.filter((x) => x.coverImage === p.coverImage).length, 1);
  assert.match(post("open-house-flyer-template").content, /href="\/blog\/real-estate-flyer-templates"/);
});

test("sign-in sheet guide: four sheets, and every jump link has a target", () => {
  const c = post("open-house-sign-in-sheet-template").content;
  for (const id of ["open-house-sign-in-sheet-simple", "open-house-sign-in-sheet-detailed", "open-house-sign-in-cards", "open-house-sign-in-sheet-template"]) {
    assert.ok(c.includes('href="/downloads/' + id + '.pdf" download'), id);
  }
  for (const m of Array.from(c.matchAll(/href="#([a-z-]+)"/g))) assert.ok(c.includes('id="' + m[1] + '"'), m[1]);
});

test("LionDesk, shut down in 2025, is only ever mentioned as discontinued", () => {
  for (const p of posts) {
    const mentions = p.content.split("\n").filter((line) => line.includes("LionDesk"));
    for (const line of mentions) assert.match(line, /shut down in 2025|winding the product down|What Happened to LionDesk/, p.slug);
  }
});

test("new copy has no em dashes", () => {
  for (const slug of ["real-estate-flyer-templates", "open-house-sign-in-sheet-template"]) assert.doesNotMatch(post(slug).content, /\u2014/);
});
