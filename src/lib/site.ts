// Public address of the site, used in link previews, the sitemap and canonical links.
export const siteUrl = "https://masroufy.tn";

// Where the footer's Contact link and the businesses' price-list requests go
export const contactEmail = "contact@masroufy.tn";

// The Masroufy API: price-list and demo requests are sent there (it emails the owner back). Set
// NEXT_PUBLIC_API_URL when building once the API has its own address; until then, the same tunnel as
// the app's builds (Masroufy Mobile interface/eas.json). `npm run dev` talks to the API on this computer.
const defaultApi = process.env.NODE_ENV === "development" ? "http://localhost:4000" : "https://masroufy-api.loca.lt";
export const apiUrl = (process.env.NEXT_PUBLIC_API_URL || defaultApi).replace(/\/+$/, "");

// Links that are not known yet still use "#get" / "#top": replace them with the real URLs.
export const links = {
  appStore: "#get",
  googlePlay: "#get",
  privacy: "#top",
  contact: `mailto:${contactEmail}`,
};

// VIP prices in TND: the backend's subscription_plans (premium_monthly / premium_yearly), as in the
// app's fallback (Masroufy Mobile interface/src/lib/meta.ts). Change them in all three places.
export const vip = { monthly: 9.9, yearly: 89 };
