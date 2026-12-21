/**
 * Free downloadable templates. The files live in public/downloads and are built
 * by scripts/build-templates.mjs. Articles embed them with downloadBox(), the
 * templates page lists them, and scripts/check-templates.mjs checks that every
 * file here exists and is valid.
 */

import { TEMPLATE_MODELS } from "@/lib/templateModels.mjs";

export interface TemplateFile {
  label: string;
  href: string;
  note: string;
}

export interface Template {
  id: string;
  title: string;
  description: string;
  /** The guide that explains how to use it. */
  guideHref: string;
  guideLabel: string;
  files: TemplateFile[];
  /**
   * Optional designs shown as a gallery. Previews (public/templates) are page 1 rendered with fictional
   * sample text and original illustrations; the downloads themselves are blank.
   */
  designs?: TemplateDesign[];
  /** Set to false to hide the in-browser customizer (it only builds the open house flyer). */
  customizer?: boolean;
  /** Page 1 of the blank PDF, rendered to public/templates (826x1069), shown beside the downloads. */
  preview?: { src: string; alt: string; width: number; height: number };
}

export interface TemplateDesign {
  name: string;
  blurb: string;
  files: TemplateFile[];
  preview: { src: string; alt: string; width: number; height: number };
}

const pdf = (id: string) => ({ label: "PDF", href: `/downloads/${id}.pdf`, note: "Print and fill in by hand" });
const fillable = (id: string) => ({ label: "Fillable PDF", href: `/downloads/${id}-fillable.pdf`, note: "Type into it on screen, then save or print" });
const word = (id: string) => ({ label: "Word", href: `/downloads/${id}.docx`, note: "Edit on your computer" });
// The Modern flyer design keeps the original file names, so links shared before the gallery keep working.
const FLYER_MODERN_FILES = [pdf("open-house-flyer-template"), fillable("open-house-flyer-template"), word("open-house-flyer-template")];

const JUST_LISTED_FILES = [pdf("just-listed-flyer-template"), fillable("just-listed-flyer-template"), word("just-listed-flyer-template")];

export const TEMPLATES: Template[] = [
  {
    id: "real-estate-listing-presentation-template",
    title: "Listing presentation template",
    description:
      "Agent details, seller goals, comparable homes, pricing, a marketing plan checklist, communication plan, fees and next steps.",
    guideHref: "/blog/real-estate-listing-presentation-template",
    guideLabel: "How to fill it in",
    preview: { src: "/templates/real-estate-listing-presentation-template-preview.jpg", alt: "Page 1 of the listing presentation template: navy title band, About you and The seller and the home sections with blank lines, a comparable homes table and a pricing recommendation section", width: 826, height: 1069 },
    files: [pdf("real-estate-listing-presentation-template"), fillable("real-estate-listing-presentation-template"), word("real-estate-listing-presentation-template")],
  },
  {
    id: "listing-marketing-plan-template",
    title: "Listing marketing plan template",
    description:
      "A one-to-two page plan for a seller: goals, pricing and timeline, marketing activities, online and in-person steps, and how you will report progress.",
    guideHref: "/blog/listing-marketing-plan-template",
    guideLabel: "How to write the plan",
    preview: { src: "/templates/listing-marketing-plan-template-preview.jpg", alt: "Page 1 of the listing marketing plan template: navy title band, blank lines for the listing and seller, goals, pricing and timeline, and a marketing activities table with what you will do, when and a done column", width: 826, height: 1069 },
    files: [pdf("listing-marketing-plan-template"), fillable("listing-marketing-plan-template"), word("listing-marketing-plan-template")],
  },
  {
    id: "single-property-website-template",
    title: "Single property website content template",
    description:
      "Everything to gather before you build a page for one listing: basics, headline, description, features, neighborhood, media, buyer questions and call to action.",
    guideHref: "/blog/single-property-website-template",
    guideLabel: "How to use it",
    preview: { src: "/templates/single-property-website-template-preview.jpg", alt: "Page 1 of the single property website content template: navy title band, blank lines for property basics, a headline and hero photo, the description, and a key features table", width: 826, height: 1069 },
    files: [pdf("single-property-website-template"), fillable("single-property-website-template"), word("single-property-website-template")],
  },
  {
    id: "pre-listing-checklist-template",
    title: "Pre-listing checklist",
    description:
      "Paperwork, pricing, home preparation, photos and media, marketing setup and go-live steps to finish before a listing goes live.",
    guideHref: "/blog/pre-listing-checklist",
    guideLabel: "How to use the checklist",
    preview: { src: "/templates/pre-listing-checklist-template-preview.jpg", alt: "Page 1 of the pre-listing checklist: navy title band, property and seller lines, and tick boxes for paperwork, pricing, home preparation, photos and media, and marketing setup", width: 826, height: 1069 },
    files: [
      { label: "PDF", href: "/downloads/pre-listing-checklist-template.pdf", note: "Print and tick off by hand" },
      word("pre-listing-checklist-template"),
    ],
  },
  {
    id: "open-house-checklist-template",
    title: "Open house checklist",
    description: "What to do a week before, the day before, at the open house and afterward, with a spot for your brokerage's safety guidance.",
    guideHref: "/blog/open-house-checklist",
    guideLabel: "How to run the day",
    preview: { src: "/templates/open-house-checklist-template-preview.jpg", alt: "Page 1 of the open house checklist: navy title band, property and host lines, and tick boxes for a week before, the day before, at the open house and after", width: 826, height: 1069 },
    files: [
      { label: "PDF", href: "/downloads/open-house-checklist-template.pdf", note: "Print and tick off by hand" },
      word("open-house-checklist-template"),
    ],
  },
  {
    id: "open-house-sign-in-sheet-template",
    title: "Open house sign-in sheet",
    description:
      "A printable one-page sign-in sheet with room for a consent line, name, phone, email, whether the visitor has an agent, and notes.",
    guideHref: "/blog/open-house-sign-in-sheet-template",
    guideLabel: "What to put on it",
    preview: { src: "/templates/open-house-sign-in-sheet-template-preview.jpg", alt: "Page 1 of the open house sign-in sheet: navy title band, property address, date and host lines, a consent wording line, and a table with columns for name, phone, email, has agent and notes", width: 826, height: 1069 },
    files: [
      { label: "PDF", href: "/downloads/open-house-sign-in-sheet-template.pdf", note: "Print and keep at the door" },
      { label: "Word", href: "/downloads/open-house-sign-in-sheet-template.docx", note: "Edit the wording first" },
      { label: "Excel / Google Sheets", href: "/downloads/open-house-sign-in-sheet-template.xlsx", note: "Type into it, or import it into Google Sheets" },
    ],
  },
  {
    id: "open-house-sign-in-sheet-simple",
    title: "Simple open house sign-in sheet",
    description: "Name, phone and email with large rows for handwriting. Ready to print, with a short consent line at the bottom.",
    guideHref: "/blog/open-house-sign-in-sheet-template",
    guideLabel: "Compare all four sign-in sheets",
    preview: { src: "/templates/open-house-sign-in-sheet-simple-preview.jpg", alt: "Simple open house sign-in sheet: a Welcome, Please Sign In header, property address, date and host lines, and a large-row table for name, phone and email", width: 826, height: 1069 },
    files: [
      { label: "PDF", href: "/downloads/open-house-sign-in-sheet-simple.pdf", note: "Print it and put it on the table" },
      word("open-house-sign-in-sheet-simple"),
    ],
  },
  {
    id: "open-house-sign-in-sheet-detailed",
    title: "Detailed open house guest register",
    description: "Adds three columns that help with follow-up: whether the visitor has an agent, how they heard about the open house and when they plan to move.",
    guideHref: "/blog/open-house-sign-in-sheet-template",
    guideLabel: "Compare all four sign-in sheets",
    preview: { src: "/templates/open-house-sign-in-sheet-detailed-preview.jpg", alt: "Open house guest register: header, property address, date and host lines, and a table for name, phone, email, agent, heard about us and moving when", width: 826, height: 1069 },
    files: [
      { label: "PDF", href: "/downloads/open-house-sign-in-sheet-detailed.pdf", note: "Print it and put it on the table" },
      word("open-house-sign-in-sheet-detailed"),
    ],
  },
  {
    id: "open-house-sign-in-cards",
    title: "Open house sign-in cards",
    description: "Three cards to a page. Each visitor fills in their own card, so nobody reads anyone else's details.",
    guideHref: "/blog/open-house-sign-in-sheet-template",
    guideLabel: "Compare all four sign-in sheets",
    preview: { src: "/templates/open-house-sign-in-cards-preview.jpg", alt: "Open house sign-in cards: three cards on one page with dashed cut lines, each with name, phone, email, agent, how they heard and what they liked", width: 826, height: 1069 },
    files: [
      { label: "PDF", href: "/downloads/open-house-sign-in-cards.pdf", note: "Print, cut and hand out" },
      word("open-house-sign-in-cards"),
    ],
  },
  {
    id: "real-estate-flyer-templates",
    title: "Real estate flyer templates",
    description:
      "Four flyers: just listed, home for sale, price improved and just sold. Fill in the details, add your photo and print.",
    guideHref: "/blog/real-estate-flyer-templates",
    guideLabel: "What to put on each flyer",
    files: JUST_LISTED_FILES,
    customizer: false,
    designs: [
      {
        name: "Just Listed",
        blurb: "Navy headline band, one large photo, price, four fact tiles and highlights.",
        files: JUST_LISTED_FILES,
        preview: { src: "/templates/just-listed-flyer-preview.jpg", alt: "Just Listed flyer sample: navy headline band with showing details and MLS number, house photo, price, address, home facts, highlights and agent contact bar with a QR code", width: 826, height: 1069 },
      },
      {
        name: "Home for Sale",
        blurb: "A full-width photo, three smaller photos, a description and highlights.",
        files: [pdf("for-sale-flyer-template"), fillable("for-sale-flyer-template"), word("for-sale-flyer-template")],
        preview: { src: "/templates/for-sale-flyer-preview.jpg", alt: "Home for Sale flyer sample: large house photo with a gold banner, green details band with price and address, three room photos, facts, description and highlights", width: 826, height: 1069 },
      },
      {
        name: "Price Improved",
        blurb: "Plain white layout that puts the new price and one line of text in front.",
        files: [pdf("price-improved-flyer-template"), fillable("price-improved-flyer-template"), word("price-improved-flyer-template")],
        preview: { src: "/templates/price-improved-flyer-preview.jpg", alt: "Price Improved flyer sample: house photo, centered headline, showing details, address, new price, home facts and a short message", width: 826, height: 1069 },
      },
      {
        name: "Just Sold",
        blurb: "Burgundy headline band with the closing date, for neighbors who may sell next.",
        files: [pdf("just-sold-flyer-template"), fillable("just-sold-flyer-template"), word("just-sold-flyer-template")],
        preview: { src: "/templates/just-sold-flyer-preview.jpg", alt: "Just Sold flyer sample: burgundy headline band with closing date, house photo, sold price, address, home facts and a note to neighbors", width: 826, height: 1069 },
      },
    ],
  },
  {
    id: "open-house-flyer-template",
    title: "Open house flyer templates",
    description:
      "Three designs laid out like finished flyers, ready to fill in, print or edit. Each has the event details, price and facts, photo space, highlights and a contact bar with a QR code square, plus a before-you-print checklist on page 2.",
    guideHref: "/blog/open-house-flyer-template",
    guideLabel: "How to use it",
    // Modern keeps the original file names, so existing links keep working.
    files: FLYER_MODERN_FILES,
    designs: [
      {
        name: "Classic",
        blurb: "Full-width photo with an Open House banner, a strip of three photos, facts, a short description and highlights.",
        files: [pdf("open-house-flyer-template-classic"), fillable("open-house-flyer-template-classic"), word("open-house-flyer-template-classic")],
        preview: {
          src: "/templates/open-house-flyer-classic-preview.jpg",
          alt: "Classic open house flyer template sample: large house photo with a gold Open House banner, date, time, price and address band, three room photos, home facts, description, highlights and an agent contact bar with a QR code",
          width: 826,
          height: 1069,
        },
      },
      {
        name: "Modern",
        blurb: "Navy headline band with the date and time, one large photo, price and address, fact tiles and highlights.",
        files: FLYER_MODERN_FILES,
        preview: {
          src: "/templates/open-house-flyer-modern-preview.jpg",
          alt: "Modern open house flyer template sample: navy Open House headline band with date and time, large house photo, price and address, four fact tiles, highlights and an agent contact bar with a QR code",
          width: 826,
          height: 1069,
        },
      },
      {
        name: "Minimal",
        blurb: "White space, one photo and large type, with the event details centered and a light contact section.",
        files: [pdf("open-house-flyer-template-minimal"), fillable("open-house-flyer-template-minimal"), word("open-house-flyer-template-minimal")],
        preview: {
          src: "/templates/open-house-flyer-minimal-preview.jpg",
          alt: "Minimal open house flyer template sample: house photo, centered Open House title in serif type, date and time, street address, city and price, home facts, a short message and contact details with a QR code",
          width: 826,
          height: 1069,
        },
      },
    ],
  },
  {
    id: "seller-net-sheet-template",
    title: "Seller net sheet",
    description: "A blank net sheet with two columns, so a seller can compare two offers or two prices. Every line is there, from agent fees to loan payoffs.",
    guideHref: "/seller-net-sheet-calculator",
    guideLabel: "Use the calculator instead",
    preview: { src: "/templates/seller-net-sheet-template-preview.jpg", alt: "Page 1 of the seller net sheet template: property details, then a table with sale price, agent fees, closing costs, loan payoffs and estimated net for two offers", width: 826, height: 1069 },
    files: [pdf("seller-net-sheet-template"), fillable("seller-net-sheet-template"), word("seller-net-sheet-template")],
  },
  {
    id: "seller-update-report-template",
    title: "Seller update report",
    description:
      "A short weekly update for a listing's seller: activity, showing feedback, what you did, nearby market activity and your recommendation.",
    guideHref: "/blog/seller-update-report-template",
    guideLabel: "How to write the update",
    preview: { src: "/templates/seller-update-report-template-preview.jpg", alt: "Page 1 of the seller update report template: navy title band, blank lines for the listing and period, an activity table comparing this period with the last, showing feedback lines and a what I did this period checklist", width: 826, height: 1069 },
    files: [pdf("seller-update-report-template"), fillable("seller-update-report-template"), word("seller-update-report-template")],
  },
  {
    id: "real-estate-lead-response-scripts",
    title: "Lead response scripts",
    description:
      "Edit-and-paste first replies for text and email, an after-hours auto-reply, a voicemail script, showing confirmations and day 3 and day 7 check-ins.",
    guideHref: "/blog/how-to-respond-to-real-estate-leads",
    guideLabel: "How to respond to leads",
    preview: { src: "/templates/real-estate-lead-response-scripts-preview.jpg", alt: "Page 1 of the lead response scripts template: navy title band, your details, and example scripts with blank lines for a first text reply, a first email reply, an after-hours auto-reply and a voicemail", width: 826, height: 1069 },
    files: [pdf("real-estate-lead-response-scripts"), fillable("real-estate-lead-response-scripts"), word("real-estate-lead-response-scripts")],
  },
  {
    id: "listing-faq-worksheet",
    title: "Listing FAQ worksheet",
    description:
      "The questions buyers ask most, with blanks for your answers. Fill it in before you publish so your listing page and AI chat give accurate answers.",
    guideHref: "/blog/listing-faq-questions-buyers-ask",
    guideLabel: "Why it matters",
    preview: { src: "/templates/listing-faq-worksheet-preview.jpg", alt: "Page 1 of the listing FAQ worksheet: navy title band and blank lines for cost and terms, the home, showing and offers, and community and logistics", width: 826, height: 1069 },
    files: [pdf("listing-faq-worksheet"), fillable("listing-faq-worksheet"), word("listing-faq-worksheet")],
  },
  {
    id: "lead-follow-up-tracker",
    title: "Lead follow-up tracker",
    description:
      "A one-page tracker for each lead's first reply time, day 1, day 3 and day 7 touches, status and next step.",
    guideHref: "/blog/real-estate-lead-nurture-campaign",
    guideLabel: "How to nurture leads",
    preview: { src: "/templates/lead-follow-up-tracker-preview.jpg", alt: "Page 1 of the lead follow-up tracker: navy title band and a table with columns for lead name, source, first reply time, day 1, day 3 and day 7 follow-ups, status and next step", width: 826, height: 1069 },
    files: [
      pdf("lead-follow-up-tracker"),
      fillable("lead-follow-up-tracker"),
      word("lead-follow-up-tracker"),
      { label: "Excel / Google Sheets", href: "/downloads/lead-follow-up-tracker.xlsx", note: "Type into it, or import it into Google Sheets" },
    ],
  },
  {
    id: "real-estate-buyer-questionnaire-template",
    title: "Buyer questionnaire",
    description:
      "An intake form for a new buyer: contact details, timeline, budget and financing, the home they want, working with an agent, showings and a fair housing reminder.",
    guideHref: "/blog/real-estate-buyer-questionnaire",
    guideLabel: "How to use it",
    preview: { src: "/templates/real-estate-buyer-questionnaire-template-preview.jpg", alt: "Page 1 of the buyer questionnaire template: navy title band, blank lines for buyer details, timeline and situation, budget and financing, and the home they want, with must-haves, nice-to-haves and deal-breakers", width: 826, height: 1069 },
    files: [pdf("real-estate-buyer-questionnaire-template"), fillable("real-estate-buyer-questionnaire-template"), word("real-estate-buyer-questionnaire-template")],
  },
];

export function getTemplate(id: string): Template | undefined {
  return TEMPLATES.find((t) => t.id === id);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const FORMAT_BADGES: Record<string, { text: string; color: string }> = {
  PDF: { text: "PDF", color: "#b91c1c" },
  "Fillable PDF": { text: "FILL", color: "#c2410c" },
  Word: { text: "DOC", color: "#1d4ed8" },
  "Excel / Google Sheets": { text: "XLS", color: "#15803d" },
};

function fileButton(f: TemplateFile, compact = false): string {
  const style = compact
    ? "display:flex;align-items:center;gap:10px;margin:0 0 8px;padding:10px 12px;border-radius:8px;background:#9a8866;color:#ffffff;font-weight:600;font-size:14px;text-decoration:none;text-align:left;"
    : "display:inline-flex;align-items:center;gap:10px;margin:0 4px 8px;padding:10px 16px;border-radius:8px;background:#9a8866;color:#ffffff;font-weight:600;font-size:14px;text-decoration:none;text-align:left;vertical-align:top;";
  const b = FORMAT_BADGES[f.label];
  const badge = b
    ? '<span aria-hidden="true" style="flex:none;display:inline-block;min-width:30px;padding:3px 5px;border-radius:4px;background:#ffffff;color:' + b.color + ';font-size:10px;font-weight:800;letter-spacing:0.04em;text-align:center;line-height:1.2;">' + b.text + "</span>"
    : "";
  return (
    '<a href="' + f.href + '" download style="' + style + '">' + badge + "<span>Download " + f.label +
    '<span style="display:block;font-size:11px;font-weight:400;opacity:0.9;">' + f.note + "</span></span></a>"
  );
}

const FORMAT_NAMES: Record<string, string> = { PDF: "PDF", "Fillable PDF": "fillable PDF", Word: "Word", "Excel / Google Sheets": "Excel" };
function detailsStrip(files: TemplateFile[]): string {
  const names = Array.from(new Set(files.map((f) => FORMAT_NAMES[f.label] || f.label)));
  const list = names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names[names.length - 1] : names[0];
  return '<div style="margin:0 0 12px;font-size:13px;font-weight:600;color:#374151;">US Letter 8.5 &times; 11 in &middot; ' + list + " &middot; Free download, no sign-up</div>";
}

/**
 * Placeholder for the in-browser customizer (components/TemplateCustomizer.tsx): colors, title and the agent's
 * details, built with the same PDF builder as the published file. Space is reserved so the page does not shift.
 */
function customizerSlot(id: string): string {
  const model = (TEMPLATE_MODELS as Record<string, { title: string; subtitle: string }>)[id];
  if (!model) return "";
  return '<div data-template-customizer="' + id + '" data-title="' + esc(model.title) + '" data-subtitle="' + esc(model.subtitle) + '" style="min-height:48px;"></div>';
}
const customizerPanelSlot = (id: string) => '<div data-customizer-panel="' + id + '"></div>';

const FILLABLE_NOTE =
  '<div style="margin-top:6px;font-size:12px;color:#6b7280;">Fillable PDF: open it in a PDF reader such as Adobe Acrobat Reader to type into the blanks. Some phone and browser previews cannot.</div>';
const GENERAL_NOTE =
  '<div style="margin-top:6px;font-size:12px;color:#6b7280;">No email or sign-up needed. General guidance, not legal advice. Adjust it to your brokerage&rsquo;s and local requirements.</div>';

/** One card per design: a sample preview (linked to that design's printable PDF) and its own downloads. */
function designCard(d: TemplateDesign): string {
  const printable = d.files.find((f) => f.label === "PDF") || d.files[0];
  return (
    '<div style="min-width:0;padding:10px;border:1px solid #ddd8c8;border-radius:10px;background:#ffffff;">' +
    '<a href="' + printable.href + '" aria-label="' + esc(d.name + " design: open the printable PDF") + '" style="display:block;">' +
    '<img src="' + d.preview.src + '" alt="' + esc(d.preview.alt) + '" width="' + d.preview.width + '" height="' + d.preview.height +
    '" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;aspect-ratio:' + d.preview.width + " / " + d.preview.height +
    ';border:1px solid #ddd8c8;border-radius:6px;box-shadow:0 4px 14px rgba(15,23,42,0.14);" />' +
    "</a>" +
    '<div style="margin-top:8px;"><span style="display:inline-block;padding:2px 8px;border-radius:999px;background:#eceae3;color:#374151;font-size:11px;font-weight:600;">Sample preview</span></div>' +
    '<div style="margin:4px 0 2px;font-size:16px;font-weight:700;color:#111827;">' + d.name + "</div>" +
    '<div style="margin:0 0 10px;font-size:13px;color:#4b5563;">' + d.blurb + "</div>" +
    d.files.map((f) => fileButton(f, true)).join("") +
    "</div>"
  );
}

/** HTML for the free-download box used inside article content and on the templates page. */
export function downloadBox(id: string): string {
  const t = getTemplate(id);
  if (!t) throw new Error("Unknown template id: " + id);
  const all = t.designs ? t.designs.flatMap((d) => d.files) : t.files;
  const hasFillable = all.some((f) => f.label === "Fillable PDF");
  const header =
    '<div style="font-size:12px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#75634a;">Free download</div>' +
    '<div style="margin-top:4px;font-size:18px;font-weight:700;color:#111827;">' + t.title + "</div>" +
    '<div style="margin:4px 0 14px;font-size:14px;color:#4b5563;">' + t.description + "</div>";
  const open = '<div data-template-box style="margin:24px 0;padding:20px;border:1px solid #ddd8c8;border-radius:12px;background:#f8f7f4;">';
  if (t.designs) {
    return (
      open +
      header +
      detailsStrip(all).replace("Free download,", "Free downloads,") +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(' + (t.designs.length === 4 ? 240 : 190) + 'px,1fr));gap:14px;">' + t.designs.map(designCard).join("") + "</div>" +
      (t.customizer === false ? "" : '<div data-template-customizer="' + t.id + '" data-kind="flyer" style="min-height:48px;"></div>') +
      '<div style="margin-top:12px;font-size:12px;color:#6b7280;">Previews show fictional sample text and illustrations, not a real property or agent. The downloads are blank, ready for your own details and photos.</div>' +
      (hasFillable ? FILLABLE_NOTE : "") +
      GENERAL_NOTE +
      '<div style="margin-top:10px;font-size:13px;color:#374151;">Rather build it from a listing? <a href="/signup" style="color:#75634a;font-weight:600;">Customize a flyer online in ListingFlare</a>. That needs a ListingFlare account; the 14-day free trial needs no credit card.</div>' +
      "</div>"
    );
  }
  const notes = (hasFillable ? FILLABLE_NOTE : "") + GENERAL_NOTE;
  if (!t.preview) {
    return open + header + detailsStrip(t.files) + "<div>" + t.files.map((f) => fileButton(f)).join("") + customizerSlot(t.id) + "</div>" + customizerPanelSlot(t.id) + notes + "</div>";
  }
  // Desktop: a large page-1 preview with the downloads stacked beside it. Phones: the preview, then the downloads.
  const printable = t.files.find((f) => f.label === "PDF") || t.files[0];
  return (
    open + header + detailsStrip(t.files) +
    '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:20px 28px;margin-top:6px;">' +
    '<div style="flex:1 1 320px;max-width:410px;margin:0 auto;">' +
    '<a href="' + printable.href + '" aria-label="' + esc(t.title + ": open the printable PDF") + '" style="display:block;">' +
    '<img src="' + t.preview.src + '" alt="' + esc(t.preview.alt) + '" width="' + t.preview.width + '" height="' + t.preview.height +
    '" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;aspect-ratio:' + t.preview.width + " / " + t.preview.height +
    ';border:1px solid #ddd8c8;border-radius:6px;background:#ffffff;box-shadow:0 6px 18px rgba(15,23,42,0.16);" /></a>' +
    '<div style="margin-top:8px;text-align:center;"><span style="display:inline-block;padding:2px 8px;border-radius:999px;background:#eceae3;color:#374151;font-size:11px;font-weight:600;">Page 1 preview</span></div>' +
    "</div>" +
    '<div style="flex:1 1 230px;min-width:0;">' + t.files.map((f) => fileButton(f, true)).join("") + customizerSlot(t.id) + "</div>" +
    "</div>" +
    customizerPanelSlot(t.id) + notes + "</div>"
  );
}
