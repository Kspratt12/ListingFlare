"use client";

import { useState } from "react";
import Link from "next/link";
import { calculateNetSheet } from "@/lib/netSheet";

// Nothing typed here is stored or sent anywhere. Printing uses the browser's own print window.

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const val = (s: string) => parseFloat(s);

type OfferForm = { price: string; listing: string; buyer: string; credits: string };
const EMPTY: OfferForm = { price: "", listing: "", buyer: "", credits: "" };
const NAMES = ["Offer 1", "Offer 2", "Offer 3"];

const COSTS = [
  { key: "mortgagePayoff", label: "Mortgage payoff", hint: "Ask the lender for a payoff amount. It is usually higher than the balance on the statement.", sign: "$" },
  { key: "otherLiens", label: "Other loans or liens", hint: "Home equity loan, solar loan or anything else paid at closing.", sign: "$" },
  { key: "transferTaxPercent", label: "Transfer tax", hint: "Percent of the price. Leave blank if your state has none or the buyer pays.", sign: "%" },
  { key: "titleAndClosing", label: "Title, escrow and closing fees", hint: "Ask the title company or closing attorney for a quote.", sign: "$" },
  { key: "proratedTaxes", label: "Property taxes owed at closing", hint: "The seller's share up to the closing date.", sign: "$" },
  { key: "hoa", label: "HOA dues and transfer fees", hint: "", sign: "$" },
  { key: "repairs", label: "Repairs before closing", hint: "Only what has been agreed.", sign: "$" },
  { key: "other", label: "Other costs", hint: "Home warranty, staging or anything not listed.", sign: "$" },
] as const;
type CostKey = (typeof COSTS)[number]["key"];

function Field({ id, label, hint, sign, value, onChange, text }: { id: string; label: string; hint?: string; sign?: string; value: string; onChange: (v: string) => void; text?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-800">{label}</label>
      <div className="mt-1 flex items-center gap-2">
        {sign === "$" && <span aria-hidden="true" className="text-sm text-gray-500">$</span>}
        <input
          id={id}
          type="text"
          inputMode={text ? "text" : "decimal"}
          autoComplete="off"
          aria-describedby={hint ? `${id}-hint` : undefined}
          value={value}
          onChange={(e) => onChange(text ? e.target.value : e.target.value.replace(/[^0-9.]/g, ""))}
          className="min-h-11 w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 text-base text-gray-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
        />
        {sign === "%" && <span aria-hidden="true" className="text-sm text-gray-500">%</span>}
      </div>
      {hint ? <p id={`${id}-hint`} className="mt-1 text-xs text-gray-500">{hint}</p> : null}
    </div>
  );
}

export default function NetSheetCalculator() {
  const [offers, setOffers] = useState<OfferForm[]>([EMPTY]);
  const [costs, setCosts] = useState<Record<CostKey, string>>({ mortgagePayoff: "", otherLiens: "", transferTaxPercent: "", titleAndClosing: "", proratedTaxes: "", hoa: "", repairs: "", other: "" });
  const [address, setAddress] = useState("");
  const [preparedBy, setPreparedBy] = useState("");

  const setOffer = (i: number, k: keyof OfferForm, v: string) => setOffers((all) => all.map((o, n) => (n === i ? { ...o, [k]: v } : o)));
  const c = Object.fromEntries(COSTS.map((x) => [x.key, val(costs[x.key])])) as Record<CostKey, number>;
  const results = offers.map((o) => calculateNetSheet({ price: val(o.price), listingPercent: val(o.listing), buyerAgentPercent: val(o.buyer), credits: val(o.credits) }, c));
  const ready = results.some((r) => r.valid);
  const cell = (v: number) => (v > 0 ? `-${money(v)}` : "-");

  const rows: [string, (r: (typeof results)[number], o: OfferForm) => string][] = [
    ["Listing agent fee", (r) => cell(r.listingFee)],
    ["Buyer's agent fee paid by seller", (r) => cell(r.buyerAgentFee)],
    ["Credits to the buyer", (r) => cell(r.credits)],
    ["Transfer tax", (r) => cell(r.transferTax)],
    ...COSTS.filter((x) => !["mortgagePayoff", "otherLiens", "transferTaxPercent"].includes(x.key) && c[x.key] > 0).map((x): [string, () => string] => [x.label, () => cell(c[x.key])]),
    ["Mortgage payoff", () => cell(c.mortgagePayoff || 0)],
    ["Other loans or liens", () => cell(c.otherLiens || 0)],
  ];

  return (
    <div className="mt-10 print:mt-0">
      <form onSubmit={(e) => e.preventDefault()} aria-label="Net sheet details" className="space-y-8 print:hidden">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((o, i) => (
            <fieldset key={i} className="min-w-0 rounded-xl border border-gray-200 p-4">
              <legend className="px-1 font-serif text-lg font-bold text-gray-900">{NAMES[i]}</legend>
              <div className="space-y-4">
                <Field id={`price-${i}`} label="Sale price" sign="$" value={o.price} onChange={(v) => setOffer(i, "price", v)} />
                <Field id={`listing-${i}`} label="Listing agent fee" sign="%" value={o.listing} onChange={(v) => setOffer(i, "listing", v)} />
                <Field id={`buyer-${i}`} label="Buyer's agent fee, if the seller pays it" sign="%" value={o.buyer} onChange={(v) => setOffer(i, "buyer", v)} />
                <Field id={`credits-${i}`} label="Credits to the buyer" sign="$" value={o.credits} onChange={(v) => setOffer(i, "credits", v)} />
              </div>
              {i > 0 && i === offers.length - 1 && (
                <button type="button" onClick={() => setOffers((all) => all.slice(0, -1))} className="mt-3 min-h-11 text-sm font-medium text-gray-600 underline hover:text-gray-900">Remove {NAMES[i]}</button>
              )}
            </fieldset>
          ))}
          {offers.length < 3 && (
            <button type="button" onClick={() => setOffers((all) => [...all, { ...EMPTY, listing: all[0].listing }])} className="min-h-24 rounded-xl border-2 border-dashed border-gray-300 p-4 text-sm font-medium text-brand-700 hover:border-brand-500">
              + Compare another offer
            </button>
          )}
        </div>
        <p className="text-sm text-gray-500">Agent fees are negotiable and there is no standard rate, so these start blank. Use what is in your own agreements.</p>

        <fieldset>
          <legend className="font-serif text-lg font-bold text-gray-900">Costs that stay the same for every offer</legend>
          <div className="mt-4 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {COSTS.map((x) => (
              <Field key={x.key} id={`cost-${x.key}`} label={x.label} hint={x.hint} sign={x.sign} value={costs[x.key]} onChange={(v) => setCosts((all) => ({ ...all, [x.key]: v }))} />
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-serif text-lg font-bold text-gray-900">For the printed copy (optional)</legend>
          <div className="mt-4 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            <Field id="address" label="Property address" text value={address} onChange={setAddress} />
            <Field id="prepared-by" label="Your name, brokerage and phone" text value={preparedBy} onChange={setPreparedBy} />
          </div>
        </fieldset>
      </form>

      <section aria-label="Estimated net sheet" aria-live="polite" className="mt-10 rounded-xl border border-brand-200 bg-brand-50 p-5 sm:p-6 print:mt-0 print:border-0 print:bg-white print:p-0">
        <h2 className="font-serif text-2xl font-bold text-gray-900">Estimated Seller Net Sheet</h2>
        {address && <p className="mt-1 text-sm text-gray-700">{address}</p>}
        {preparedBy && <p className="mt-1 text-sm text-gray-700">Prepared by {preparedBy}</p>}
        {!ready ? (
          <p className="mt-3 text-sm text-gray-600">Type a sale price and the seller&apos;s estimated proceeds appear here.</p>
        ) : (
          <>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th scope="col" className="py-2 pr-4 text-left font-semibold">Item</th>
                    {offers.map((_, i) => <th key={i} scope="col" className="py-2 pl-4 text-right font-semibold">{NAMES[i]}</th>)}
                  </tr>
                </thead>
                <tbody className="tabular-nums text-gray-700">
                  <tr><th scope="row" className="py-1.5 pr-4 text-left font-medium text-gray-900">Sale price</th>{results.map((r, i) => <td key={i} className="py-1.5 pl-4 text-right">{r.valid ? money(r.price) : ""}</td>)}</tr>
                  {rows.map(([label, f]) => (
                    <tr key={label}><th scope="row" className="py-1.5 pr-4 text-left font-normal">{label}</th>{results.map((r, i) => <td key={i} className="whitespace-nowrap py-1.5 pl-4 text-right">{r.valid ? f(r, offers[i]) : ""}</td>)}</tr>
                  ))}
                  <tr className="border-t-2 border-gray-900 text-base font-bold text-gray-900"><th scope="row" className="py-3 pr-4 text-left">Estimated net to seller</th>{results.map((r, i) => <td key={i} className={`whitespace-nowrap py-3 pl-4 text-right ${r.net < 0 ? "text-red-700" : ""}`}>{r.valid ? money(r.net) : ""}</td>)}</tr>
                </tbody>
              </table>
            </div>
            {results.some((r) => r.valid && r.net < 0) && <p className="mt-2 text-sm text-red-700">A negative number means the seller would need to bring money to closing.</p>}
            <p className="mt-3 text-xs text-gray-600">An estimate from the numbers entered, not a closing statement. Final figures come from the lender and the title company or closing attorney. Income tax on the sale is not included.</p>
            <div className="mt-5 flex flex-wrap gap-3 print:hidden">
              <button type="button" onClick={() => window.print()} className="min-h-11 rounded-full bg-gray-950 px-6 text-sm font-medium text-white hover:bg-gray-800">Print or save as PDF</button>
            </div>
          </>
        )}
        <div className="mt-6 border-t border-brand-200 pt-5 print:hidden">
          <p className="font-semibold text-gray-900">Taking this to a listing appointment?</p>
          <p className="mt-1 text-sm text-gray-600">Show the seller how you will market the home too. ListingFlare gives each listing its own page with photos, a lead form and an AI chat assistant.</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link href="/signup" className="inline-flex min-h-11 items-center rounded-full bg-brand-700 px-6 text-sm font-medium text-white hover:bg-brand-800">Start your 14-day free trial</Link>
            <Link href="/demo" className="inline-flex min-h-11 items-center rounded-full border border-gray-300 bg-white px-6 text-sm font-medium text-gray-700 hover:bg-gray-50">See a live example</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
