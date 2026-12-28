// Current promotion. Change these lines to update the offer everywhere on the site.
// After OFFER_END_ISO passes, the page drops the discount and shows OFFER_FALLBACK instead,
// so an expired offer never stays live by accident.

export const OFFER_AMOUNT = "$1,500";
export const OFFER_NAME = "Winter Special";
export const OFFER_END_LABEL = "March 20";
export const OFFER_END_ISO = "2027-03-20T23:59:59-05:00"; // end of day, Central Time

// Fine print shown under the offer. Edit to match the real terms of the promotion.
export const OFFER_TERMS =
  "Offer valid on new remodeling projects booked by March 20, 2027. Cannot be combined with other offers or applied to previous contracts.";

export const OFFER_FALLBACK = "Free In-Home Estimates";

export const isOfferActive = () => Date.now() <= new Date(OFFER_END_ISO).getTime();

export const offer = () => {
  const active = isOfferActive();
  return {
    active,
    badge: active ? `${OFFER_AMOUNT} OFF — ${OFFER_NAME}` : OFFER_FALLBACK,
    deadline: active ? `Ends ${OFFER_END_LABEL}` : "",
    headline: active
      ? `Get ${OFFER_AMOUNT} Off Your Bathroom Remodel`
      : "Get a Free, No-Obligation In-Home Estimate",
    detail: active
      ? `Our ${OFFER_NAME.toLowerCase()} runs through ${OFFER_END_LABEL}. Request your free in-home estimate before winter ends to lock in ${OFFER_AMOUNT} off.`
      : "Book a free consultation and get a clear price for your project, with no pressure.",
    terms: active ? `*${OFFER_TERMS}` : "",
    // Button text that repeats the offer, used on buttons that scroll to the form.
    cta: active ? `Claim My ${OFFER_AMOUNT} Off` : "Get My Free Estimate",
    short: active ? `Get ${OFFER_AMOUNT} Off` : "Get Free Quote",
    zipNote: active
      ? `We'll confirm your ${OFFER_AMOUNT} ${OFFER_NAME.toLowerCase()} savings for your area.`
      : "We'll confirm availability in your area.",
    submit: active ? `Claim My Free Estimate + ${OFFER_AMOUNT} Off` : "Get My Free Estimate",
    finalCta: active
      ? `Request your estimate by ${OFFER_END_LABEL} to secure your ${OFFER_AMOUNT} savings.`
      : "Book your free consultation today.",
    faqCost: active
      ? ` Our ${OFFER_NAME.toLowerCase()} takes ${OFFER_AMOUNT} off qualifying projects booked by ${OFFER_END_LABEL}.`
      : "",
  };
};
