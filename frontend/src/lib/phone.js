// Business phone number, and the number the call buttons should dial.
//
// For visitors who come from a Google ad, Google Ads' call tracking (the "GFN Call"
// conversion, loaded through Google Tag Manager) replaces the number shown on the page
// with a Google forwarding number, so calls from the page can be counted as conversions.
// Elements marked with data-phone-display hold the shown number. The call buttons read
// it at the moment of the tap, so they dial whatever number is currently shown.

export const PHONE_NUMBER = "+1 (817)-506-9696";
export const PHONE_HREF = "tel:+18175069696";
const BUSINESS_DIGITS = "8175069696";
const STORAGE_KEY = "apex_call_number";

const lastTen = (s) => (s || "").replace(/\D/g, "").slice(-10);

// Returns the tel: link to dial: the forwarding number if Google swapped one in
// (remembered for the rest of the visit, e.g. on the booking page), otherwise the
// business number.
export const callHref = () => {
  let digits = "";
  try {
    document.querySelectorAll("[data-phone-display]").forEach((el) => {
      const d = lastTen(el.textContent);
      if (d.length === 10 && d !== BUSINESS_DIGITS) digits = d;
    });
  } catch (e) {
    // Fall back to the business number.
  }
  try {
    if (digits) sessionStorage.setItem(STORAGE_KEY, digits);
    else digits = sessionStorage.getItem(STORAGE_KEY) || "";
  } catch (e) {
    // Storage blocked: use what was found on the page, if anything.
  }
  return digits ? `tel:+1${digits}` : PHONE_HREF;
};
