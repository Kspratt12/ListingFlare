import type { Metadata } from "next";
import Link from "next/link";
import NavAuthCta from "@/components/NavAuthCta";
import NetSheetCalculator from "@/components/NetSheetCalculator";
import { downloadBox } from "@/content/templates";
import TemplateCustomizerMount from "@/components/TemplateCustomizer";

const baseUrl = "https://www.listingflare.com";
const path = "/seller-net-sheet-calculator";
const DESCRIPTION =
  "Free seller net sheet calculator for real estate agents. Compare up to three offers side by side, print the result, or download a blank net sheet template.";

export const metadata: Metadata = {
  title: "Seller Net Sheet Calculator (Free, Printable)",
  description: DESCRIPTION,
  alternates: { canonical: `${baseUrl}${path}` },
  openGraph: {
    type: "website",
    siteName: "ListingFlare",
    locale: "en_US",
    title: "Seller Net Sheet Calculator (Free, Printable) | ListingFlare",
    description: DESCRIPTION,
    url: `${baseUrl}${path}`,
    images: [{ url: "https://www.listingflare.com/opengraph-image", width: 1200, height: 630, alt: "ListingFlare" }],
  },
  twitter: { card: "summary_large_image", title: "Seller Net Sheet Calculator (Free, Printable) | ListingFlare", description: DESCRIPTION },
};

const FAQ = [
  { q: "What is a seller net sheet?", a: "It is a one-page estimate of what a seller will keep after the sale. It starts with the price, then takes off agent fees, closing costs, taxes, credits and loan payoffs." },
  { q: "How do you calculate a seller's net proceeds?", a: "Take the sale price. Subtract the selling costs, such as agent fees, title and closing fees, transfer tax and credits to the buyer. Then subtract the mortgage payoff and any other liens. What is left is the estimated net." },
  { q: "Who prepares the seller net sheet?", a: "Usually the listing agent, often before listing and again when offers come in. Title companies and closing attorneys can prepare one too, and they produce the final closing figures." },
  { q: "Is a net sheet the same as a closing statement?", a: "No. A net sheet is an estimate. The closing or settlement statement has the final numbers, prepared by the title company, escrow company or closing attorney." },
  { q: "Does the calculator save what I type?", a: "No. The math runs in your browser and nothing you enter is stored or sent to us. To keep a copy, print it or save it as a PDF." },
  { q: "What commission should I enter?", a: "The one in your own agreement. Commissions are negotiable and no rate is standard, so the calculator starts blank. Who pays the buyer's agent is negotiable as well." },
];

// The worked example. The test file checks these figures against the calculator.
const EXAMPLE: [string, string, string][] = [
  ["Sale price", "$450,000", "$460,000"],
  ["Agent fees (5% used only as an example)", "-$22,500", "-$23,000"],
  ["Credits to the buyer", "-$0", "-$12,000"],
  ["Transfer tax (0.2%)", "-$900", "-$920"],
  ["Title and closing fees", "-$2,600", "-$2,600"],
  ["Property taxes owed", "-$1,800", "-$1,800"],
  ["Mortgage payoff", "-$260,000", "-$260,000"],
];

const h2 = "font-serif text-2xl font-bold text-gray-900";
const a = "font-medium text-brand-700 underline hover:text-brand-800";

export default function Page() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "ListingFlare", item: baseUrl },
      { "@type": "ListItem", position: 2, name: "Seller Net Sheet Calculator", item: `${baseUrl}${path}` },
    ] },
    { "@context": "https://schema.org", "@type": "WebApplication", name: "Seller Net Sheet Calculator", url: `${baseUrl}${path}`, applicationCategory: "BusinessApplication", operatingSystem: "Any", description: DESCRIPTION, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];

  return (
    <div className="min-h-screen bg-white print:min-h-0">
      {jsonLd.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}

      <nav className="border-b border-gray-100 px-6 py-4 print:hidden">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link href="/" className="font-serif text-xl font-bold text-gray-900">Listing<span className="text-brand-500">Flare</span></Link>
          <div className="flex items-center gap-4">
            <Link href="/free-real-estate-templates" className="hidden text-sm text-gray-500 hover:text-gray-900 sm:block">Free templates</Link>
            <NavAuthCta className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-600" label="Start Free Trial" />
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-6 py-14 print:p-0">
        <div className="print:hidden">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-700">Free tool for agents</p>
          <h1 className="mt-3 font-serif text-4xl font-bold text-gray-900 md:text-5xl">Seller Net Sheet Calculator</h1>
          <p className="mt-5 text-lg text-gray-600">Show a seller what they could walk away with. Enter one offer or compare up to three, then print the sheet with your name on it. No sign-up.</p>
        </div>

        <NetSheetCalculator />

        <div className="print:hidden">
          <section className="mt-14">
            <h2 className={h2}>Free seller net sheet template</h2>
            <p className="mt-3 text-gray-600">Prefer paper? This blank version has the same lines, with room for two offers.</p>
            <div dangerouslySetInnerHTML={{ __html: downloadBox("seller-net-sheet-template") }} />
            <TemplateCustomizerMount />
          </section>

          <section className="mt-12">
            <h2 className={h2}>Seller net sheet example</h2>
            <p className="mt-3 text-gray-600">This home and these numbers are made up. The second offer is $10,000 higher, but the buyer asks for a $12,000 credit.</p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-gray-200 bg-gray-50"><th className="px-4 py-3 text-left">Item</th><th className="px-4 py-3 text-right">Offer 1</th><th className="px-4 py-3 text-right">Offer 2</th></tr></thead>
                <tbody className="divide-y divide-gray-100 tabular-nums text-gray-700">
                  {EXAMPLE.map(([l, x, y]) => <tr key={l}><td className="px-4 py-2.5">{l}</td><td className="px-4 py-2.5 text-right">{x === "-$0" ? "-" : x}</td><td className="px-4 py-2.5 text-right">{y}</td></tr>)}
                  <tr className="bg-brand-50 font-bold text-gray-900"><td className="px-4 py-3">Estimated net to seller</td><td className="px-4 py-3 text-right">$162,200</td><td className="px-4 py-3 text-right">$159,680</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-gray-600">The lower offer leaves the seller with $2,520 more. That is the reason to run a net sheet on every offer, not only the first.</p>
          </section>

          <section className="mt-12">
            <h2 className={h2}>When to use a net sheet</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-gray-600">
              <li><strong className="text-gray-900">At the listing appointment.</strong> Run it at two or three prices, so the seller sees what each one means to them. It fits well in your <Link href="/blog/real-estate-listing-presentation-template" className={a}>listing presentation</Link>.</li>
              <li><strong className="text-gray-900">When offers arrive.</strong> Compare what the seller keeps, then talk about financing, inspections and closing dates.</li>
              <li><strong className="text-gray-900">Before a price change.</strong> A smaller number on paper is easier to discuss than a surprise. These <Link href="/blog/seller-price-reduction-scripts" className={a}>price reduction scripts</Link> can help.</li>
            </ul>
          </section>

          <section className="mt-12">
            <h2 className={h2}>How to get the numbers right</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-gray-600">
              <li>Ask the seller to request a payoff amount from the lender. It includes interest up to a date, so it differs from the balance on the statement.</li>
              <li>Get a fee quote from the title company or closing attorney.</li>
              <li>Look up transfer tax for the state, county and city. Some have none, and some have more than one.</li>
              <li>Ask about home equity loans, solar loans, unpaid taxes and HOA dues.</li>
              <li>Mark the sheet as an estimate, date it and update it when something changes.</li>
            </ol>
            <p className="mt-4 text-gray-600">For a homeowner&apos;s view of these costs, share <Link href="/blog/how-much-does-it-cost-to-sell-a-house" className={a}>how much it costs to sell a house</Link>.</p>
          </section>

          <section className="mt-12 rounded-xl border border-brand-200 bg-brand-50 p-6 text-center">
            <h2 className="font-serif text-xl font-bold text-gray-900">Win the listing, then give it its own page</h2>
            <p className="mt-2 text-sm text-gray-600">ListingFlare builds a branded page for each listing with a photo gallery, a lead form, an AI assistant that answers buyer questions, and a QR code for open houses.</p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Link href="/signup" className="rounded-full bg-gray-950 px-6 py-2.5 text-sm font-medium text-white hover:bg-gray-800">Start your free trial</Link>
              <Link href="/demo" className="rounded-full border border-gray-300 bg-white px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50">See a live example</Link>
            </div>
            <p className="mt-3 text-xs text-gray-500">14 days free, no credit card needed.</p>
          </section>

          <section className="mt-14">
            <h2 className={h2}>Common questions</h2>
            <div className="mt-5 space-y-5">
              {FAQ.map((f) => <div key={f.q}><h3 className="font-semibold text-gray-900">{f.q}</h3><p className="mt-1 text-sm leading-relaxed text-gray-600">{f.a}</p></div>)}
            </div>
            <p className="mt-6 text-sm text-gray-500">General information, not legal or tax advice. Follow your brokerage&apos;s rules on net sheets.</p>
          </section>
        </div>
      </main>

      <footer className="border-t border-gray-100 bg-white py-10 print:hidden">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
          <Link href="/" aria-label="ListingFlare home" className="font-serif text-lg font-bold text-gray-900">Listing<span className="text-brand-500">Flare</span></Link>
          <div className="flex flex-wrap items-center justify-center gap-5 text-sm text-gray-500">
            <Link href="/blog" className="hover:text-gray-900">Blog</Link>
            <Link href="/pricing" className="hover:text-gray-900">Pricing</Link>
            <Link href="/about" className="hover:text-gray-900">About</Link>
            <Link href="/privacy" className="hover:text-gray-900">Privacy</Link>
            <Link href="/terms" className="hover:text-gray-900">Terms</Link>
            <span>&copy; {new Date().getFullYear()} ListingFlare</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
