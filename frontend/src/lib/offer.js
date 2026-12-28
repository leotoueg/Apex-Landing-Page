// Current promotion. Change these lines to update the offer everywhere on the site.
// After OFFER_END_ISO passes, the page drops the discount and shows OFFER_FALLBACK instead,
// so an expired offer never stays live by accident.

export const OFFER_AMOUNT = "$1,500";
export const OFFER_NAME = "Winter Special";
export const OFFER_END_LABEL = "March 20";
export const OFFER_END_ISO = "2027-03-20T23:59:59-05:00"; // end of day, Central Time

export const OFFER_FALLBACK = "Free In-Home Estimates";

export const isOfferActive = () => Date.now() <= new Date(OFFER_END_ISO).getTime();

export const offer = () => {
  const active = isOfferActive();
  return {
    active,
    badge: active ? `${OFFER_AMOUNT} OFF — ${OFFER_NAME}` : OFFER_FALLBACK,
    headline: active
      ? `Get ${OFFER_AMOUNT} Off Your Bathroom Remodel`
      : "Get a Free, No-Obligation In-Home Estimate",
    detail: active
      ? `Our ${OFFER_NAME.toLowerCase()} runs through ${OFFER_END_LABEL}. Book your free consultation before winter ends to lock in ${OFFER_AMOUNT} off.`
      : "Book a free consultation and get a clear price for your project, with no pressure.",
    finalCta: active
      ? `Book your consultation by ${OFFER_END_LABEL} and secure your ${OFFER_AMOUNT} savings.`
      : "Book your free consultation today.",
    faqCost: active
      ? ` Our ${OFFER_NAME.toLowerCase()} takes ${OFFER_AMOUNT} off qualifying projects booked by ${OFFER_END_LABEL}.`
      : "",
  };
};
