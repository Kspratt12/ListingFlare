import { assertNoNetworkAttempts } from "./_isolation";
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { getAllPosts, getRelatedPosts } from "../blog";

// Consumer articles outside the listing-agent audience stay readable but are kept out of
// search results, the sitemap and related-post lists, without the "being updated" notice.
const SRC = process.env.LF_SRC_DIR as string;
const read = (rel: string) => fs.readFileSync(path.join(SRC, rel), "utf8").replace(/\r\n/g, "\n");
const posts = getAllPosts();

const OFF_TOPIC = [
  "what-not-to-fix-when-selling-a-house",
  "how-much-does-it-cost-to-sell-a-house",
  "first-time-home-sellers-guide",
  "home-staging-tips-to-sell-your-house-faster",
  "how-to-choose-a-real-estate-agent",
  "how-to-sell-your-house-fast-in-raleigh-nc",
  "moving-to-raleigh-nc-guide",
];

test("the off-topic consumer articles are noindex with reason off-topic, and still published", () => {
  for (const slug of OFF_TOPIC) {
    const p = posts.find((x) => x.slug === slug);
    assert.ok(p, slug + " is still registered");
    assert.equal(p!.noindex, true, slug);
    assert.equal(p!.noindexReason, "off-topic", slug);
  }
});

test("off-topic articles never appear as related posts", () => {
  for (const p of posts) {
    for (const r of getRelatedPosts(p.slug, 10)) assert.ok(!OFF_TOPIC.includes(r.slug), `${r.slug} related to ${p.slug}`);
  }
});

test("the article page shows the outdated notice only when the reason is not off-topic, and keeps noindex robots", () => {
  const page = read("app/blog/[slug]/page.tsx");
  assert.match(page, /\{post\.noindex && post\.noindexReason !== "off-topic" && \(/);
  assert.match(page, /post\.noindex \? \{ robots: \{ index: false, follow: true \} \}/);
});

test("the sitemap skips every noindex article", () => {
  assert.match(read("app/sitemap.ts"), /if \(post\.noindex\) continue;/);
});

test("no test in this file reached the network", () => {
  assertNoNetworkAttempts();
});
