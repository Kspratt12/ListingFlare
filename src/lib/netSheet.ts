// Seller net sheet math. Every figure comes from the visitor: there are no default commission rates,
// because commissions are negotiable, and no default taxes or fees, because they vary by place.

export interface NetSheetOffer {
  price: number;
  /** Percentages of the offer price. */
  listingPercent: number;
  buyerAgentPercent: number;
  /** Seller credits or concessions, in dollars. */
  credits: number;
}

export interface NetSheetCosts {
  mortgagePayoff: number;
  otherLiens: number;
  /** Transfer or excise tax as a percentage of the price. */
  transferTaxPercent: number;
  titleAndClosing: number;
  proratedTaxes: number;
  hoa: number;
  repairs: number;
  other: number;
}

export interface NetSheetResult {
  valid: boolean;
  price: number;
  listingFee: number;
  buyerAgentFee: number;
  credits: number;
  transferTax: number;
  /** Everything taken off the price except loans and liens. */
  sellingCosts: number;
  payoffs: number;
  /** Can be negative: the seller would have to bring money to closing. */
  net: number;
}

const num = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);
const cents = (n: number) => Math.round(n * 100) / 100;
const pct = (price: number, p: number) => cents((price * Math.min(num(p), 100)) / 100);

export function calculateNetSheet(offer: NetSheetOffer, costs: NetSheetCosts): NetSheetResult {
  const price = num(offer.price);
  const listingFee = pct(price, offer.listingPercent);
  const buyerAgentFee = pct(price, offer.buyerAgentPercent);
  const transferTax = pct(price, costs.transferTaxPercent);
  const credits = num(offer.credits);
  const sellingCosts = cents(
    listingFee + buyerAgentFee + transferTax + credits +
    num(costs.titleAndClosing) + num(costs.proratedTaxes) + num(costs.hoa) + num(costs.repairs) + num(costs.other)
  );
  const payoffs = cents(num(costs.mortgagePayoff) + num(costs.otherLiens));
  return { valid: price > 0, price, listingFee, buyerAgentFee, credits, transferTax, sellingCosts, payoffs, net: cents(price - sellingCosts - payoffs) };
}
