// Content of the free downloadable templates. Plain data, no imports, so it can load in the browser
// without the PDF library. Block types: h2, fields, para, note, bullets, checks, table, lines, pagebreak.
// fields rows are arrays of one or two labels.

export const FOOTER = "Free template from ListingFlare (listingflare.com). General guidance, not legal advice."

// ───────────────────────── content ─────────────────────────
// Block types: h2, fields, para, note, bullets, checks, table, lines, pagebreak.
// fields rows are arrays of one or two labels.

export const listingPresentation = {
  file: "real-estate-listing-presentation-template",
  title: "Listing Presentation",
  subtitle: "Fill this in before the meeting, then walk the seller through it. Replace the example wording with your own and follow your brokerage's requirements.",
  blocks: [
    { t: "h2", text: "1. About you" },
    { t: "fields", rows: [["Agent name", "Brokerage"], ["Phone", "Email"], ["License no. (if shown)", "Years in this area"]] },
    { t: "note", text: "Keep this short. Use only testimonials you have permission to share, and check your brokerage's rules on what you may claim." },
    { t: "h2", text: "2. The seller and the home" },
    { t: "fields", rows: [["Seller name(s)", "Meeting date"], ["Property address"], ["Target move date", "Reason for moving"]] },
    { t: "note", text: "What does the seller want, and what worries them? Write it in their words so you can show you listened." },
    { t: "lines", n: 3 },
    { t: "h2", text: "3. Market and comparable homes" },
    { t: "note", text: "Use recent, nearby sales and active listings from your MLS, and be ready to explain each adjustment. Do not guess at numbers you have not checked." },
    { t: "table", cols: [["Address", 30], ["Sold or active", 14], ["Price", 14], ["Date", 12], ["Size and beds/baths", 16], ["Adjustments", 14]], rows: 6 },
    { t: "h2", text: "4. Pricing recommendation" },
    { t: "fields", rows: [["Recommended list price or range"], ["Why this price (in one or two sentences)"]] },
    { t: "note", text: "Explain your reasoning with the comparables above. Avoid telling the seller what they want to hear if the data does not support it." },
    { t: "h2", text: "5. Marketing plan" },
    { t: "note", text: "Tick only what you will actually do for this listing, and add a date or owner where it helps. These are common items, not a promise of results." },
    { t: "checks", items: [
      "Professional photos",
      "Written listing description",
      "MLS entry and syndication",
      "A web page for this one listing with a link or QR code",
      "Open house or broker open",
      "Social media posts",
      "Email or text to my contacts",
      "Yard sign and printed flyers",
    ] },
    { t: "fields", rows: [["Other marketing"], ["Photo and showing prep date"]] },
    { t: "h2", text: "6. How we will communicate" },
    { t: "fields", rows: [["Update schedule (for example weekly)"], ["Preferred method (call, text, email)"], ["How showing feedback is shared"]] },
    { t: "h2", text: "7. Fees and agreement" },
    { t: "note", text: "Describe fees and the agreement in plain language, in line with your brokerage's policies and local law. Do not give legal or tax advice." },
    { t: "fields", rows: [["Fee or commission as agreed"], ["Agreement length and conditions"]] },
    { t: "h2", text: "8. Next steps" },
    { t: "fields", rows: [["Next step"], ["Follow-up date", "Who does what"]] },
    { t: "note", text: "This template is a starting point, not legal advice. Follow your brokerage's required forms and disclosures and the rules where you work." },
  ],
}

export const openHouseSignIn = {
  file: "open-house-sign-in-sheet-template",
  title: "Open House Sign-In Sheet",
  subtitle: "Print it and keep it at the door. Add your own consent wording first, so visitors know how their details will be used.",
  blocks: [
    { t: "fields", rows: [["Property address"], ["Open house date", "Hosted by"]] },
    { t: "note", text: "Consent wording to edit and place here (example): By signing in, I agree that the host may contact me about this property. Check your brokerage's rules, and the rules where you work on calls and text messages, before you use or change this wording." },
    { t: "lines", n: 2 },
    { t: "table", cols: [["Name", 24], ["Phone", 17], ["Email", 27], ["Has agent? Y/N", 15], ["Notes", 17]], rows: 18 },
    { t: "note", text: "Visitors choose what to share. Do not require contact details to enter, and keep the sheet face-down or covered so visitors cannot read each other's details." },
  ],
}

// The next three go on the table as they are: no instructions or template label where visitors read them.
const SIGN_IN_CONSENT = "By signing in, I agree that the host may contact me about this property. Sharing your details is optional."

export const openHouseSignInSimple = {
  file: "open-house-sign-in-sheet-simple",
  title: "Welcome! Please Sign In",
  subtitle: "Thank you for visiting our open house.",
  visitorFacing: true,
  blocks: [
    { t: "fields", rows: [["Property address"], ["Date", "Hosted by"]] },
    { t: "table", cols: [["Name", 32], ["Phone", 26], ["Email", 42]], rows: 15, rowH: 11 },
    { t: "note", text: SIGN_IN_CONSENT },
  ],
}

export const openHouseSignInDetailed = {
  file: "open-house-sign-in-sheet-detailed",
  title: "Open House Guest Register",
  subtitle: "Thank you for visiting. Please fill in what you are happy to share.",
  visitorFacing: true,
  blocks: [
    { t: "fields", rows: [["Property address"], ["Date", "Hosted by"]] },
    { t: "table", cols: [["Name", 22], ["Phone", 16], ["Email", 25], ["Agent? Y/N", 11], ["Heard about us", 14], ["Moving when?", 12]], rows: 16, rowH: 10.5 },
    { t: "note", text: SIGN_IN_CONSENT },
  ],
}

const visitorCard = [
  { t: "h2", text: "Welcome! Please sign in" },
  { t: "fields", rows: [["Name"], ["Phone", "Email"], ["Working with an agent? (Y/N)", "Heard about us from"], ["What did you like about the home?"]] },
  { t: "note", text: SIGN_IN_CONSENT },
]
export const openHouseSignInCards = {
  file: "open-house-sign-in-cards",
  title: "Open House Sign-In Cards",
  subtitle: "Three cards to a page. Cut along the dashed lines, so each visitor fills in a private card.",
  // The first cut removes the title strip, which is for the agent, not visitors.
  blocks: [{ t: "cut" }, ...visitorCard, { t: "cut" }, ...visitorCard, { t: "cut" }, ...visitorCard],
}

export const openHouseFlyer = {
  file: "open-house-flyer-template",
  title: "Open House Flyer",
  subtitle: "A flyer to fill in, print or edit. In the Word version, add your listing photo and your brokerage branding before you print.",
  blocks: [
    { t: "h2", text: "Event and price" },
    { t: "fields", rows: [["Headline (for example, Open House)"], ["Date", "Time"], ["Property address"], ["Price", "Beds and baths"], ["Square feet", "Year built"]] },
    { t: "note", text: "Copy the price and facts from the MLS listing so the flyer and the listing match." },
    { t: "table", cols: [["Place your best exterior or living room photo here (in Word, insert a picture)", 100]], rows: 4 },
    { t: "h2", text: "Highlights" },
    { t: "note", text: "List three to five specific features that are true for this home. Describe the property, not the people who might live there." },
    { t: "lines", n: 3 },
    { t: "h2", text: "See more and contact" },
    { t: "fields", rows: [["Link the QR code points to"], ["Agent name", "Brokerage"], ["Phone", "Email"]] },
    { t: "checks", items: ["QR code added next to the link and tested with a phone"] },
    { t: "note", text: "Add your brokerage logo, license number and any disclosures your brokerage or state requires." },
    { t: "h2", text: "Before you print" },
    { t: "checks", items: [
      "Date, time, address, price and facts match the MLS listing",
      "Wording follows your brokerage's advertising and fair housing rules",
      "Printed one copy and read it start to finish",
    ] },
  ],
}

export const buyerQuestionnaire = {
  file: "real-estate-buyer-questionnaire-template",
  title: "Buyer Questionnaire",
  subtitle: "Use it before the first call or at the first meeting. Ask only what you will use, and let the buyer skip anything they prefer not to answer.",
  blocks: [
    { t: "h2", text: "Buyer details" },
    { t: "fields", rows: [["Buyer name(s)"], ["Phone", "Email"], ["Best way to reach you", "Best time"], ["How did you hear about me"]] },
    { t: "h2", text: "Timeline and situation" },
    { t: "fields", rows: [["Ideal move date", "Reason for moving"], ["Renting or owning now"], ["Lease end date (if renting)", "Need to sell a home first? (Y/N)"]] },
    { t: "h2", text: "Budget and financing" },
    { t: "note", text: "Ask only what you will use, and do not give financial advice. Refer financing questions to a licensed lender." },
    { t: "fields", rows: [["Price range you are comfortable with"], ["Pre-approved? (Y/N)", "Lender (if any)"]] },
    { t: "h2", text: "The home you want" },
    { t: "fields", rows: [["Areas or neighborhoods"], ["Property type", "Bedrooms and bathrooms"], ["Minimum size (sq ft)", "Parking needs"]] },
    { t: "note", text: "Must-haves: the home needs these." },
    { t: "lines", n: 3 },
    { t: "note", text: "Nice-to-haves: good if the home has them." },
    { t: "lines", n: 2 },
    { t: "note", text: "Deal-breakers: the buyer would not consider a home with these." },
    { t: "lines", n: 2 },
    { t: "h2", text: "Getting around" },
    { t: "fields", rows: [["Places you travel to often (work, family, other)"], ["Things nearby that matter to you (parks, transit, shops)"]] },
    { t: "h2", text: "Working with an agent" },
    { t: "fields", rows: [["Working with another agent? (Y/N)"], ["Buyer agreement in place? (Y/N)"]] },
    { t: "note", text: "Follow your brokerage's rules about buyer representation agreements and about working with a buyer who already has an agent." },
    { t: "h2", text: "Showings" },
    { t: "fields", rows: [["Days and times you are free for showings"], ["Anyone else who should attend"]] },
    { t: "h2", text: "Fair housing" },
    { t: "note", text: "Ask about the home and what the buyer needs from it. Do not ask about or record anything related to race, color, religion, sex, national origin, disability or family status, or other characteristics protected where you work, and do not steer buyers toward or away from areas. Follow your brokerage's policies." },
    { t: "h2", text: "Notes and next steps" },
    { t: "lines", n: 3 },
    { t: "fields", rows: [["Next step", "Follow-up date"]] },
  ],
}

export const sellerUpdate = {
  file: "seller-update-report-template",
  title: "Seller Update Report",
  subtitle: "A short weekly update for a listing's seller. Fill in real numbers from your own records, and keep buyer details private.",
  blocks: [
    { t: "h2", text: "Listing" },
    { t: "fields", rows: [["Property address"], ["Seller name(s)", "Report date"], ["Reporting period"]] },
    { t: "h2", text: "Activity this period" },
    { t: "note", text: "Use counts from your own records, such as your listing page, MLS and showing schedule. Leave a cell blank if you do not have the figure." },
    { t: "table", cols: [["Measure", 32], ["This period", 17], ["Last period", 17], ["Notes", 34]], rows: 7 },
    { t: "note", text: "Suggested rows: listing page visits, online inquiries, showings, open house visitors, offers or written feedback." },
    { t: "h2", text: "Showing feedback" },
    { t: "note", text: "Summarize themes in neutral words, without buyer names or contact details. Example: Two visitors liked the kitchen and one mentioned the age of the roof." },
    { t: "lines", n: 4 },
    { t: "h2", text: "What I did this period" },
    { t: "checks", items: [
      "Shared the listing on social media",
      "Sent the listing to my contacts",
      "Held or scheduled an open house",
      "Updated photos or the description",
      "Followed up with buyers who inquired",
    ] },
    { t: "fields", rows: [["Other"]] },
    { t: "h2", text: "Market activity nearby" },
    { t: "note", text: "New listings, price changes and recent sales that affect this home. Stick to facts you have checked." },
    { t: "lines", n: 3 },
    { t: "h2", text: "Recommendation and next steps" },
    { t: "note", text: "Say what you suggest and why, for example keeping the price, changing it, or adding marketing. Tie it to the activity above." },
    { t: "lines", n: 3 },
    { t: "fields", rows: [["Seller questions to answer"], ["Next update date"], ["Agent name", "Phone"]] },
    { t: "note", text: "General guidance, not legal advice. Follow your brokerage's rules on what you may share with sellers." },
  ],
}

export const sellerNetSheet = {
  file: "seller-net-sheet-template",
  title: "Seller Net Sheet",
  subtitle: "An estimate of what the seller keeps after the sale. Use one column per offer or price. Agent fees are negotiable, so fill in your own.",
  blocks: [
    { t: "h2", text: "Property" },
    { t: "fields", rows: [["Property address"], ["Seller name(s)", "Date"], ["Prepared by", "Phone"], ["Expected closing date"]] },
    { t: "h2", text: "Estimated net to seller" },
    { t: "note", text: "Start with the sale price, subtract each cost, then subtract the loan payoffs. What is left is the estimated net." },
    { t: "table", cols: [["Item", 44], ["Offer or price 1", 28], ["Offer or price 2", 28]], rows: 14, labels: ["Sale price", "Listing agent fee", "Buyer's agent fee, if seller pays", "Credits to the buyer", "Transfer tax", "Title, escrow and closing fees", "Property taxes owed at closing", "HOA dues and fees", "Repairs before closing", "Other costs", "Mortgage payoff", "Other loans or liens", "Total costs and payoffs", "ESTIMATED NET TO SELLER"] },
    { t: "h2", text: "Notes" },
    { t: "lines", n: 3 },
    { t: "h2", text: "Before you share it" },
    { t: "checks", items: ["Payoff amount came from the lender, not the monthly statement", "Closing fees are a quote from the title company or attorney", "Transfer tax checked for the state, county and city"] },
    { t: "note", text: "This is an estimate, not a closing statement. Final figures come from the lender and the title company or closing attorney. It does not include income tax on the sale. General guidance, not legal or tax advice." },
  ],
}

export const propertyWebsite = {
  file: "single-property-website-template",
  title: "Single Property Website: Content Template",
  subtitle: "Fill in every section before you build the page. Use facts you have checked, and keep the wording about the home, not about the people who might buy it.",
  blocks: [
    { t: "h2", text: "1. Property basics" },
    { t: "fields", rows: [["Street address"], ["City", "State and ZIP"], ["List price", "Property type"], ["Beds", "Baths"], ["Square feet", "Year built"], ["Lot size", "HOA fee (if any)"]] },
    { t: "h2", text: "2. Headline and first impression" },
    { t: "note", text: "One short headline that says what makes this home worth a visit. Avoid vague superlatives you cannot back up." },
    { t: "lines", n: 2 },
    { t: "fields", rows: [["Hero photo (which shot and why)"]] },
    { t: "h2", text: "3. Description" },
    { t: "note", text: "Three short paragraphs: the home, its best features, and the location. Use facts, not adjectives, and include only what you can verify." },
    { t: "lines", n: 6 },
    { t: "h2", text: "4. Key features" },
    { t: "table", cols: [["Feature", 36], ["Detail", 64]], rows: 8 },
    { t: "h2", text: "5. Neighborhood" },
    { t: "note", text: "Mention only what you have checked, and send buyers to official sources for schools and taxes." },
    { t: "fields", rows: [["Schools (check the district site)"], ["Commute or transit"], ["Nearby shops and parks"], ["What buyers often ask about the area"]] },
    { t: "h2", text: "6. Photos, video and tours" },
    { t: "checks", items: [
      "Exterior, front",
      "Main living areas",
      "Kitchen",
      "Primary bedroom and bath",
      "Outdoor space",
      "Floor plan or layout",
      "Video walkthrough (optional)",
      "Virtual tour link (optional)",
    ] },
    { t: "h2", text: "7. Questions buyers ask" },
    { t: "note", text: "Write the answers once. They work as an on-page FAQ and as source material for any chat assistant. Common topics: HOA fees, property taxes, age of the roof and HVAC, utilities, school district, parking, pets, and offer deadlines." },
    { t: "table", cols: [["Question", 40], ["Answer", 60]], rows: 8 },
    { t: "h2", text: "8. Call to action and lead form" },
    { t: "fields", rows: [["Main button text (for example Schedule a showing)"], ["Form fields you will ask for"], ["Who is notified, and how fast you will reply"]] },
    { t: "h2", text: "9. Agent details" },
    { t: "fields", rows: [["Agent name", "Brokerage"], ["Phone", "Email"], ["License no. (if required)"]] },
    { t: "note", text: "Fair housing: describe the home, not the people. Avoid wording that suggests a preference or limitation based on a protected class, and follow your brokerage's and MLS rules on advertising." },
  ],
}

export const openHouseChecklist = {
  file: "open-house-checklist-template",
  title: "Open House Checklist",
  subtitle: "Tick things off before, during and after the open house. Add anything your brokerage requires, including its safety guidance.",
  blocks: [
    { t: "fields", rows: [["Property address"], ["Date and time", "Hosted by"]] },
    { t: "h2", text: "A week before" },
    { t: "checks", items: [
      "Confirm the date and time with the seller",
      "Schedule cleaning and any staging",
      "Check that the open house shows on the MLS and your listing page",
      "Print flyers with a link or QR code",
      "Post on social media and email your contacts",
      "Tell nearby neighbors if you wish",
      "Plan signs and parking",
      "Read your brokerage's open house and safety guidance",
    ] },
    { t: "h2", text: "The day before" },
    { t: "checks", items: [
      "Walk through with the seller: put away valuables, medication and personal papers",
      "Print sign-in sheets and test the QR sign-in link on your phone",
      "Prepare a one-page feature sheet",
      "Check the weather and have a backup plan",
      "Charge your phone, and tell someone your schedule",
    ] },
    { t: "h2", text: "At the open house" },
    { t: "checks", items: [
      "Arrive early, turn on lights and open the blinds",
      "Put out signs",
      "Set up the sign-in at the door",
      "Greet every visitor and note what they say",
      "Know where the exits are, and follow your safety guidance",
      "Walk every room at the end before you leave",
    ] },
    { t: "h2", text: "After" },
    { t: "checks", items: [
      "Lock up and turn off lights",
      "Send a thank-you the same day or next morning",
      "Enter new contacts in your CRM",
      "Share feedback with the seller",
      "Schedule follow-ups for about day 3 and day 7",
    ] },
    { t: "note", text: "General guidance, not legal advice. Follow your brokerage's rules and local requirements for open houses, advertising and safety." },
  ],
}

export const marketingPlan = {
  file: "listing-marketing-plan-template",
  title: "Listing Marketing Plan",
  subtitle: "A one-to-two page plan to give a seller once they hire you. List only what you will actually do, and do not promise results.",
  blocks: [
    { t: "h2", text: "Listing and seller" },
    { t: "fields", rows: [["Property address"], ["Seller name(s)", "Agent"], ["Plan date"]] },
    { t: "h2", text: "Goals" },
    { t: "fields", rows: [["Seller's main goal"], ["Target timeline"]] },
    { t: "h2", text: "Pricing and timeline" },
    { t: "fields", rows: [["Planned list price", "List date"], ["Price review date", "Open house date(s)"]] },
    { t: "h2", text: "Marketing activities" },
    { t: "note", text: "Examples: professional photos, a web page for this one listing, social posts, email to your contacts, an open house. Add a date and who is responsible." },
    { t: "table", cols: [["Activity", 28], ["What I will do", 40], ["When", 16], ["Done", 16]], rows: 10 },
    { t: "h2", text: "Online" },
    { t: "checks", items: [
      "Listed on the MLS",
      "A web page for this listing, with a link or QR code",
      "Social media posts",
      "Email or text to my contacts",
      "Paid promotion (only if agreed with the seller)",
    ] },
    { t: "fields", rows: [["Link to the listing page"]] },
    { t: "h2", text: "In person" },
    { t: "checks", items: ["Yard sign", "Open house", "Broker preview", "Printed flyers"] },
    { t: "h2", text: "Communication" },
    { t: "fields", rows: [["Update schedule (for example weekly)"], ["Preferred method (call, text, email)"]] },
    { t: "h2", text: "How we will measure progress" },
    { t: "fields", rows: [["Numbers I will report (for example visits, inquiries, showings)"], ["Review dates"]] },
    { t: "h2", text: "Acknowledgement" },
    { t: "fields", rows: [["Seller signature", "Date"], ["Agent signature", "Date"]] },
    { t: "note", text: "This plan describes activities, not guaranteed results. It is not a contract. Follow your brokerage's required forms and the rules where you work." },
  ],
}

export const preListing = {
  file: "pre-listing-checklist-template",
  title: "Pre-Listing Checklist",
  subtitle: "Work through this before the listing goes live. Add the forms and steps your brokerage and your state require.",
  blocks: [
    { t: "fields", rows: [["Property address"], ["Seller name(s)", "Target go-live date"]] },
    { t: "h2", text: "Paperwork" },
    { t: "checks", items: [
      "Listing agreement signed",
      "Seller disclosures completed, as required where you work",
      "HOA documents requested, if any",
      "Ownership and title details confirmed",
      "Property tax information gathered",
      "Showing instructions and lockbox plan agreed",
      "Occupancy and access details noted",
    ] },
    { t: "h2", text: "Pricing" },
    { t: "checks", items: ["Comparable sales reviewed", "Pricing strategy agreed with the seller", "Price review date set"] },
    { t: "h2", text: "Home preparation" },
    { t: "checks", items: [
      "Declutter and deep clean",
      "Repairs list agreed",
      "Staging plan",
      "Curb appeal and landscaping",
      "Utilities on for photos and showings",
      "Plan for pets during showings",
    ] },
    { t: "h2", text: "Photos and media" },
    { t: "checks", items: ["Photographer booked", "Video or 3D tour, if used", "Floor plan, if used", "Photos reviewed and chosen"] },
    { t: "h2", text: "Marketing setup" },
    { t: "checks", items: [
      "Listing description written and fact-checked",
      "Listing page ready, with the lead form tested",
      "QR code and flyer ready",
      "Social posts scheduled",
      "Open house scheduled",
      "Email to my contacts ready",
    ] },
    { t: "h2", text: "Go live" },
    { t: "fields", rows: [["Go-live date", "MLS number"], ["First seller update date"]] },
    { t: "note", text: "General guidance, not legal advice. Required forms, disclosures and steps vary by brokerage and location." },
  ],
}

export const leadResponseScripts = {
  file: "real-estate-lead-response-scripts",
  title: "Lead Response Scripts",
  subtitle: "Edit each script into your own voice, then keep them where you can paste them fast. Fast and personal beats long and polished.",
  blocks: [
    { t: "h2", text: "Your details" },
    { t: "fields", rows: [["Your name", "Brokerage"], ["Phone", "Booking link"]] },
    { t: "h2", text: "1. First text reply to a new listing inquiry" },
    { t: "note", text: "Example: Hi [name], this is [your name] with [brokerage]. Thanks for asking about [address]. I can answer questions or set up a showing. What would help most?" },
    { t: "lines", n: 3 },
    { t: "h2", text: "2. First email reply" },
    { t: "note", text: "Example: Subject: [address] - quick answer. Hi [name], thanks for your interest in [address]. Here is the link to the listing: [link]. Would you like to see it in person? Here is my calendar: [booking link]." },
    { t: "lines", n: 4 },
    { t: "h2", text: "3. After-hours auto-reply" },
    { t: "note", text: "Example: Thanks for reaching out about [address]. I will reply first thing in the morning. If it is urgent, call or text [phone]. Meanwhile, you can book a showing here: [booking link]." },
    { t: "lines", n: 3 },
    { t: "h2", text: "4. Voicemail script (under 20 seconds)" },
    { t: "note", text: "Example: Hi [name], [your name] with [brokerage] returning your inquiry on [address]. I will text you the details now. Call or text me at [phone] any time." },
    { t: "lines", n: 3 },
    { t: "h2", text: "5. Showing request confirmation" },
    { t: "note", text: "Example: You are set for [day] at [time] at [address]. I will meet you there. Reply here if anything changes." },
    { t: "lines", n: 2 },
    { t: "h2", text: "6. Day 3 and day 7 check-ins" },
    { t: "lines", n: 4 },
    { t: "h2", text: "Before you send" },
    { t: "checks", items: [
      "I have permission to text or email this person",
      "Every marketing email has my address and a way to opt out",
      "I only stated facts I can back up from the listing",
      "I stopped contacting anyone who asked me to stop",
    ] },
    { t: "note", text: "General guidance, not legal advice. Rules on texts, calls and emails vary, so follow your brokerage's guidance and the rules where you work." },
  ],
}

export const listingFaqWorksheet = {
  file: "listing-faq-worksheet",
  title: "Listing FAQ Worksheet",
  subtitle: "Answer these before you publish. Whatever you write here is what buyers (and an AI chat assistant) can accurately tell people, so leave a line blank if you do not know.",
  blocks: [
    { t: "fields", rows: [["Property address"], ["Prepared by", "Date"]] },
    { t: "h2", text: "Cost and terms" },
    { t: "fields", rows: [["List price", "Property taxes (annual)"], ["HOA fee and what it covers"], ["Average utility costs (from the seller)"], ["Special assessments"]] },
    { t: "h2", text: "The home" },
    { t: "fields", rows: [["Year built", "Roof age"], ["HVAC age", "Water heater age"], ["Updates and when"], ["What is included in the sale"], ["What is not included"]] },
    { t: "h2", text: "Showing and offers" },
    { t: "fields", rows: [["Showing availability"], ["Pets in the home?", "Occupied or vacant"], ["Offer deadline (if any)"], ["Seller timeline"]] },
    { t: "h2", text: "Community and logistics" },
    { t: "note", text: "State facts you can verify and link to official sources. Do not describe who lives in an area or steer buyers by neighborhood makeup. Fair housing rules apply." },
    { t: "fields", rows: [["Parking"], ["Internet providers available"], ["School district (link to the district's own lookup)"], ["Flood zone status (link to the official map)"]] },
    { t: "h2", text: "Questions you are asked most" },
    { t: "lines", n: 6 },
    { t: "note", text: "General guidance, not legal advice. Follow your brokerage's disclosure and fair housing requirements." },
  ],
}

export const leadFollowUpTracker = {
  file: "lead-follow-up-tracker",
  title: "Lead Follow-Up Tracker",
  subtitle: "One row per lead. The goal is simple: no lead goes more than a day without a note on what happens next.",
  blocks: [
    { t: "fields", rows: [["Listing or campaign"], ["Week of"]] },
    { t: "table", cols: [["Lead name", 18], ["Source", 12], ["First reply (time)", 14], ["Day 1", 10], ["Day 3", 10], ["Day 7", 10], ["Status", 12], ["Next step", 14]], rows: 18 },
    { t: "note", text: "Status ideas: new, replied, showing booked, toured, offer stage, not interested. Record only what you need, and remove people who ask you to stop." },
  ],
}


/** Every template model by its id (the file name in public/downloads). */
export const TEMPLATE_MODELS = Object.fromEntries([listingPresentation, openHouseSignIn, openHouseSignInSimple, openHouseSignInDetailed, openHouseSignInCards, openHouseFlyer, buyerQuestionnaire, sellerUpdate, sellerNetSheet, propertyWebsite, openHouseChecklist, marketingPlan, preListing, leadResponseScripts, listingFaqWorksheet, leadFollowUpTracker].map((m) => [m.file, m]))
