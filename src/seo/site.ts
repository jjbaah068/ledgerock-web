// Business facts used in search metadata and structured data.
// Keep these in step with the footer, navbar and contact page.

export const SITE_NAME = "Ledge Rock at Cricket Creek";
export const BRAND = "Ledge Rock";
export const COMPANY_NAME = "Lakeshore Properties Group, LLC";
export const PHONE = "+1-206-979-4955";
export const EMAIL = "danb@lakeshorepropgrp.com";

export const ADDRESS = {
  streetAddress: "13500–13800 Ledge Rock Lane",
  addressLocality: "Omaha",
  addressRegion: "AR",
  postalCode: "72662",
  addressCountry: "US",
} as const;

/** Centre of the community (between Lots 4 and 6). */
export const GEO = { latitude: 36.4921, longitude: -93.2896 } as const;

/** Search phrases the whole site should rank for. */
export const CORE_KEYWORDS = [
  "Table Rock Lake lots for sale",
  "Table Rock Lake land for sale",
  "lakefront lots Table Rock Lake",
  "Table Rock Lake waterfront property",
  "Omaha Arkansas lakefront lots",
  "Boone County Arkansas land for sale",
  "gated lake community Arkansas",
  "build-ready lake lots",
  "Ledge Rock at Cricket Creek",
];
