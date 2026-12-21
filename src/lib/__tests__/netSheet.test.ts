import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { calculateNetSheet } from "../netSheet";

const costs = { mortgagePayoff: 260000, otherLiens: 0, transferTaxPercent: 0.2, titleAndClosing: 2600, proratedTaxes: 1800, hoa: 0, repairs: 0, other: 0 };
const one = { price: 450000, listingPercent: 2.5, buyerAgentPercent: 2.5, credits: 0 };
const src = (f: string) => fs.readFileSync(path.join(process.cwd(), "src", f), "utf8");

test("net sheet: the worked example on the page matches the calculator", () => {
  const a = calculateNetSheet(one, costs);
  const b = calculateNetSheet({ ...one, price: 460000, credits: 12000 }, costs);
  assert.equal(a.listingFee + a.buyerAgentFee, 22500);
  assert.equal(b.listingFee + b.buyerAgentFee, 23000);
  assert.deepEqual([a.transferTax, b.transferTax], [900, 920]);
  assert.deepEqual([a.net, b.net], [162200, 159680]);
  const page = src("app/seller-net-sheet-calculator/page.tsx");
  for (const s of ["$162,200", "$159,680", "$2,520", "-$22,500", "-$23,000", "-$900", "-$920", "-$12,000"]) assert.ok(page.includes(s), s);
});

test("net sheet: every cost line comes off the price", () => {
  const r = calculateNetSheet(one, { mortgagePayoff: 1, otherLiens: 2, transferTaxPercent: 0, titleAndClosing: 4, proratedTaxes: 8, hoa: 16, repairs: 32, other: 64 });
  assert.equal(r.net, 450000 - 22500 - 127);
});

test("net sheet: can go negative, and blanks or bad input never give NaN", () => {
  assert.equal(calculateNetSheet({ ...one, price: 200000 }, costs).net < 0, true);
  const r = calculateNetSheet({ price: NaN, listingPercent: -5, buyerAgentPercent: NaN, credits: -1 }, { ...costs, mortgagePayoff: NaN, transferTaxPercent: 900 });
  assert.equal(r.valid, false);
  for (const v of Object.values(r)) if (typeof v === "number") assert.ok(!Number.isNaN(v));
});

test("net sheet: no commission rate is suggested, and the page has its calls to action", () => {
  const ui = src("components/NetSheetCalculator.tsx");
  assert.match(ui, /const EMPTY: OfferForm = \{ price: "", listing: "", buyer: "", credits: "" \}/);
  assert.match(ui, /negotiable and there is no standard rate/);
  for (const f of [ui, src("app/seller-net-sheet-calculator/page.tsx")]) {
    assert.match(f, /href="\/signup"/);
    assert.match(f, /href="\/demo"/);
    assert.doesNotMatch(f, /\u2014/);
  }
  assert.match(src("app/sitemap.ts"), /\/seller-net-sheet-calculator`/);
});
