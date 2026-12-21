// Facts shown on public listing pages must be ones the agent entered, and the demo's AI must match its page.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { demoFacts } from "../demo-data";
import { listingFactLines } from "../listingAiContext";

const src = path.join(process.cwd(), "src");
const read = (p: string) => fs.readFileSync(path.join(src, p), "utf8");

test("an unchecked HOA box is never published as 'No HOA'", () => {
  assert.ok(!/["'`]No HOA["'`]/.test(read("components/PropertyAttributes.tsx")));
});

test("the demo page and the demo assistant use the same facts", () => {
  const lines = listingFactLines(demoFacts).join("\n");
  assert.match(lines, /HOA: yes, \$210 per month/);
  assert.match(lines, /Parking spaces: 3/);
  assert.match(read("app/api/ai/chat/route.ts"), /\.\.\.demoFacts/);
  assert.match(read("app/demo/page.tsx"), /hoaFeeMonthly=\{demoFacts\.hoa_fee_monthly\}/);
});

test("days on market is counted after mount so server and browser HTML match", () => {
  const bar = read("components/ListingStatsBar.tsx");
  assert.match(bar, /useEffect\(\(\) => \{\s+setDom\(/);
});
