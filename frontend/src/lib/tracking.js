// Ad click attribution + GTM helpers.
// Stores the Google click id and UTM tags from the landing URL so every lead
// sent to GoHighLevel says which ad click it came from (needed later for
// offline conversion imports).

const STORAGE_KEY = "apex_attribution";
const MAX_AGE_DAYS = 90;
const PARAMS = [
  "gclid",
  "gbraid",
  "wbraid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "keyword",
  "matchtype",
  "device",
];

const readStore = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    const ageDays = (Date.now() - (data.savedAt || 0)) / 86400000;
    return ageDays > MAX_AGE_DAYS ? null : data;
  } catch (e) {
    return null;
  }
};

const writeStore = (data) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    // Storage can be blocked (private mode); the in-memory copy still works.
  }
};

let memoryCopy = null;

// Call once when any landing page loads.
export const captureAttribution = () => {
  const qs = new URLSearchParams(window.location.search);
  const fromUrl = {};
  PARAMS.forEach((p) => {
    const v = qs.get(p);
    if (v) fromUrl[p] = v.slice(0, 200);
  });

  const existing = readStore() || memoryCopy;
  const hasNewClick = fromUrl.gclid || fromUrl.gbraid || fromUrl.wbraid || fromUrl.utm_source;

  if (hasNewClick || !existing) {
    const data = {
      ...fromUrl,
      landing_page: window.location.pathname,
      referrer: document.referrer ? document.referrer.slice(0, 200) : "",
      savedAt: Date.now(),
    };
    memoryCopy = data;
    writeStore(data);
    return data;
  }
  memoryCopy = existing;
  return existing;
};

// Fields to add to a webhook payload.
export const getAttribution = () => {
  const data = readStore() || memoryCopy || {};
  const out = {};
  PARAMS.forEach((p) => {
    out[p] = data[p] || "";
  });
  out.landing_page = data.landing_page || window.location.pathname;
  out.referrer = data.referrer || "";
  return out;
};

export const pushToDataLayer = (event, data = {}) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data });
};
