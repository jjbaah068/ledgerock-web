import { LOTS, type Lot } from "../data/lots";
import heroImage from "../assets/hero-lake-cove-aerial-edited.webp";
import shorelineImage from "../assets/shoreline-marina-aerial.webp";
import aboutImage from "../assets/about-hero-1280.jpg";
import communityImage from "../assets/community-home-pool-aerial.webp";
import {
  ADDRESS,
  BRAND,
  COMPANY_NAME,
  CORE_KEYWORDS,
  EMAIL,
  GEO,
  PHONE,
  SITE_NAME,
} from "./site";

/** Turns a site path or asset URL into an absolute URL. */
export type Abs = (pathOrUrl: string) => string;
export type JsonLd = Record<string, unknown>;

export interface SeoMeta {
  /** Full document title, 50–60 characters where possible. */
  title: string;
  /** Meta description, under about 160 characters. */
  description: string;
  /** Canonical path, e.g. "/about". */
  path: string;
  keywords?: string[];
  /** Share image: an imported asset URL or a site path. */
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
  jsonLd?: (abs: Abs) => JsonLd[];
}

const DEFAULT_IMAGE_ALT =
  "Aerial view of a wooded cove on Table Rock Lake at Ledge Rock at Cricket Creek";

// ─── Shared structured data ────────────────────────────────────────────────

const postalAddress = { "@type": "PostalAddress", ...ADDRESS };
const geoCoordinates = { "@type": "GeoCoordinates", ...GEO };

const organization = (abs: Abs): JsonLd => ({
  "@type": "RealEstateAgent",
  "@id": abs("/#organization"),
  name: COMPANY_NAME,
  alternateName: SITE_NAME,
  url: abs("/"),
  image: abs(heroImage),
  telephone: PHONE,
  email: EMAIL,
  address: postalAddress,
  geo: geoCoordinates,
  areaServed: ["Table Rock Lake", "Omaha, Arkansas", "Boone County, Arkansas"],
});

const community = (abs: Abs): JsonLd => ({
  "@type": "Place",
  "@id": abs("/#community"),
  name: SITE_NAME,
  description:
    "A gated community of 14 residential lots on 20 acres with 1,250 feet of Table Rock Lake shoreline in Omaha, Arkansas.",
  address: postalAddress,
  geo: geoCoordinates,
  containedInPlace: { "@type": "LakeBodyOfWater", name: "Table Rock Lake" },
  amenityFeature: [
    "Gated entry",
    "Paved roads",
    "Power, water and fiber internet to each lot",
    "Cricket Creek Marina on site",
  ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
});

const webPage = (abs: Abs, type: string, meta: Pick<SeoMeta, "title" | "description" | "path">): JsonLd => ({
  "@type": type,
  "@id": abs(`${meta.path}#webpage`),
  url: abs(meta.path),
  name: meta.title,
  description: meta.description,
  isPartOf: { "@id": abs("/#website") },
  about: { "@id": abs("/#community") },
});

function breadcrumbs(abs: Abs, trail: Array<[name: string, path: string]>): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: abs(path),
    })),
  };
}

const graph = (...nodes: JsonLd[]): JsonLd[] => [{ "@context": "https://schema.org", "@graph": nodes }];

// ─── Static pages ──────────────────────────────────────────────────────────

const home: SeoMeta = {
  path: "/",
  title: `Table Rock Lake Lots for Sale | ${SITE_NAME}`,
  description:
    "Build-ready lakefront and lake-view lots on Table Rock Lake in Omaha, AR. A gated 14-lot community with utilities and fiber in place, 20 minutes from Branson.",
  keywords: CORE_KEYWORDS,
  image: heroImage,
  jsonLd: (abs) =>
    graph(
      {
        "@type": "WebSite",
        "@id": abs("/#website"),
        url: abs("/"),
        name: SITE_NAME,
        alternateName: [BRAND, "LedgeRock"],
        publisher: { "@id": abs("/#organization") },
      },
      organization(abs),
      community(abs),
      webPage(abs, "WebPage", home),
    ),
};

const properties: SeoMeta = {
  path: "/properties",
  title: `Available Table Rock Lake Lots | ${SITE_NAME}`,
  description:
    "Browse lakefront and lake-view homesites for sale on Table Rock Lake, Arkansas: 1 to 2+ acre lots with paved road, power, water and fiber at the lot.",
  keywords: [
    "Table Rock Lake lots for sale",
    "lakefront building lots Arkansas",
    "lake view lots for sale",
    "waterfront land Table Rock Lake",
    "Omaha AR land for sale",
    "Boone County AR lots",
    "homesites near Branson MO",
  ],
  image: shorelineImage,
  imageAlt: "Aerial view of the Table Rock Lake shoreline and marina near Ledge Rock",
  jsonLd: (abs) =>
    graph(
      webPage(abs, "CollectionPage", properties),
      breadcrumbs(abs, [["Home", "/"], ["Available Lots", "/properties"]]),
      {
        "@type": "ItemList",
        name: "Available lots at Ledge Rock at Cricket Creek",
        itemListElement: LOTS.map((lot, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: lotHeadline(lot),
          url: abs(`/properties/${lot.id}`),
        })),
      },
    ),
};

const tableRockLiving: SeoMeta = {
  path: "/tablerockliving",
  title: `Table Rock Lake Living Near Branson, MO | ${BRAND}`,
  description:
    "Life at Ledge Rock on Table Rock Lake: Cricket Creek Marina on site, Big Cedar and Top of the Rock 15 minutes away, downtown Branson in 20. See the area map.",
  keywords: [
    "living on Table Rock Lake",
    "Table Rock Lake Arkansas",
    "Cricket Creek Marina",
    "lake homes near Branson MO",
    "Big Cedar Lodge",
    "Top of the Rock",
    "Omaha Arkansas",
  ],
  image: communityImage,
  imageAlt: "Aerial view of a lakeside home and pool on Table Rock Lake",
  jsonLd: (abs) =>
    graph(
      webPage(abs, "WebPage", tableRockLiving),
      breadcrumbs(abs, [["Home", "/"], ["Table Rock Living", "/tablerockliving"]]),
      community(abs),
    ),
};

const about: SeoMeta = {
  path: "/about",
  title: `About Lakeshore Properties Group | ${SITE_NAME}`,
  description:
    "Meet Lakeshore Properties Group, the developer behind Ledge Rock at Cricket Creek: 20 acres and 1,250 ft of Table Rock Lake shoreline in Omaha, Arkansas.",
  keywords: [
    "Lakeshore Properties Group",
    "Ledge Rock at Cricket Creek developer",
    "Table Rock Lake development",
    "gated lake community Arkansas",
    "Daniel Butler",
  ],
  image: aboutImage,
  imageAlt: "The Ledge Rock at Cricket Creek community on Table Rock Lake",
  jsonLd: (abs) =>
    graph(
      webPage(abs, "AboutPage", about),
      breadcrumbs(abs, [["Home", "/"], ["About", "/about"]]),
      organization(abs),
    ),
};

const contact: SeoMeta = {
  path: "/contact",
  title: `Contact Us & Schedule a Lot Tour | ${SITE_NAME}`,
  description:
    "Ask about pricing or book a private tour of lakefront lots at Ledge Rock at Cricket Creek on Table Rock Lake. Call (206) 979-4955 or send us a message.",
  keywords: [
    "schedule a lot tour Table Rock Lake",
    "Table Rock Lake lot pricing",
    "Ledge Rock contact",
    "Lakeshore Properties Group phone",
  ],
  image: heroImage,
  jsonLd: (abs) =>
    graph(
      webPage(abs, "ContactPage", contact),
      breadcrumbs(abs, [["Home", "/"], ["Contact", "/contact"]]),
      organization(abs),
    ),
};

const privacy: SeoMeta = {
  path: "/privacy",
  title: `Privacy Policy | ${SITE_NAME}`,
  description:
    "How Lakeshore Properties Group collects, uses and protects the information you share through the Ledge Rock at Cricket Creek website.",
  image: heroImage,
};

/** Every public page with a fixed URL, by path. */
export const PAGE_SEO: Record<string, SeoMeta> = Object.fromEntries(
  [home, properties, tableRockLiving, about, contact, privacy].map((meta) => [meta.path, meta]),
);

export const NOT_FOUND_SEO: SeoMeta = {
  path: "/404",
  title: `Page Not Found | ${SITE_NAME}`,
  description: "The page you were looking for could not be found.",
  noindex: true,
};

export const ADMIN_SEO: SeoMeta = {
  path: "/admin",
  title: `Admin | ${BRAND}`,
  description: "Ledge Rock administration.",
  noindex: true,
};

/** Login and dashboard routes: kept out of search results. */
export const isPrivatePath = (path: string) =>
  path === "/lr-manage" || path === "/admin" || path.startsWith("/admin/");

// ─── Lot and property pages ────────────────────────────────────────────────

function lotHeadline(lot: Lot) {
  const acres = lot.acreage.replace(/\s*acres?$/i, "");
  return `${lot.name}: ${acres}-Acre ${lot.viewType} Lot on Table Rock Lake`;
}

function shorelinePhrase(shoreline: string) {
  return /^\d/.test(shoreline) ? `with ${shoreline}` : `with ${shoreline.charAt(0).toLowerCase()}${shoreline.slice(1)}`;
}

function truncate(text: string, max = 158) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/[\s,.;:–-]+\S*$/, "")}…`;
}

/** The fields of a listing the SEO builder needs (a static lot or a published property). */
export interface ListingSeoInput {
  id: string;
  name: string;
  status: string;
  price: string;
  description: string;
  image: string;
  gallery: string[];
  location: string;
  viewType?: "Lakefront" | "Lakeview";
  lotId?: string;
}

function listingJsonLd(
  abs: Abs,
  meta: Pick<SeoMeta, "title" | "description" | "path">,
  listing: Pick<ListingSeoInput, "name" | "status" | "price" | "gallery">,
  place: JsonLd,
): JsonLd[] {
  const amount = Number(listing.price.replace(/[^\d.]/g, ""));
  return graph(
    {
      "@type": "RealEstateListing",
      "@id": abs(`${meta.path}#listing`),
      url: abs(meta.path),
      name: meta.title,
      description: meta.description,
      image: listing.gallery.slice(0, 6).map(abs),
      about: place,
      offers: {
        "@type": "Offer",
        availability:
          listing.status === "Sold" ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
        ...(amount > 0 ? { price: amount, priceCurrency: "USD" } : {}),
        seller: { "@id": abs("/#organization") },
      },
    },
    breadcrumbs(abs, [["Home", "/"], ["Available Lots", "/properties"], [listing.name, meta.path]]),
  );
}

export function lotSeo(lot: Lot): SeoMeta {
  const path = `/properties/${lot.id}`;
  const meta: SeoMeta = {
    path,
    title: `${lotHeadline(lot)} | ${BRAND}`,
    description: truncate(
      `${lot.name} at Ledge Rock: ${lot.acreage} ${shorelinePhrase(lot.shoreline)} on Table Rock Lake, Omaha, AR. Paved road, power, water and fiber at the lot. Ready to build.`,
    ),
    keywords: [
      `${lot.viewType.toLowerCase()} lot Table Rock Lake`,
      `${lot.acreage} lake lot Arkansas`,
      "Table Rock Lake lots for sale",
      "build-ready lake lot",
      "Omaha AR land for sale",
      SITE_NAME,
    ],
    image: lot.image,
    imageAlt: lot.galleryCaptions?.[0] ?? `${lot.name} at ${SITE_NAME} on Table Rock Lake`,
  };
  meta.jsonLd = (abs) =>
    listingJsonLd(abs, meta, lot, {
      "@type": "Place",
      name: `${lot.name}, ${SITE_NAME}`,
      address: postalAddress,
      ...(lot.coordinates
        ? { geo: { "@type": "GeoCoordinates", latitude: lot.coordinates[0], longitude: lot.coordinates[1] } }
        : {}),
      containedInPlace: { "@id": abs("/#community") },
    });
  return meta;
}

/** SEO for a listing page: the richer lot version for static lots, a generic one for published properties. */
export function listingSeo(listing: ListingSeoInput): SeoMeta {
  const lot = LOTS.find((entry) => entry.id === (listing.lotId ?? listing.id));
  if (lot) return lotSeo(lot);

  const path = `/properties/${listing.id}`;
  const kind = listing.viewType ? `${listing.viewType} Property` : "Property";
  const meta: SeoMeta = {
    path,
    title: `${listing.name}: ${kind} on Table Rock Lake | ${BRAND}`,
    description: truncate(listing.description || `${listing.name} at ${listing.location}.`),
    keywords: ["Table Rock Lake property for sale", "Table Rock Lake real estate", "Omaha AR real estate", SITE_NAME],
    image: listing.image,
    imageAlt: `${listing.name} on Table Rock Lake`,
  };
  meta.jsonLd = (abs) =>
    listingJsonLd(abs, meta, listing, { "@type": "Place", name: listing.name, address: listing.location });
  return meta;
}

/** Lot pages known at build time, for the sitemap and pre-rendered heads. */
export const LOT_SEO: SeoMeta[] = LOTS.map(lotSeo);

export { DEFAULT_IMAGE_ALT };
