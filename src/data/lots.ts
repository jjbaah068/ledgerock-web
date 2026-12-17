// PLACEHOLDER DATA — replace once Dan confirms exact lot numbers, pricing,
// acreage, and shoreline footage per lot (open item from the SRS, OI-1).


import lotPhoto1 from "../assets/Lasater-16.webp";
import lotPhoto2 from "../assets/Lasater-13.webp";
import lotPhoto3 from "../assets/Lasater-21.webp";
import lot9Photo from "../assets/Lasater-2.webp";

// Shared site plans: used across several lots.
import siteMapLots456 from "../assets/site/lots-4-5-6-site-map.webp";
import communityMap from "../assets/site/community-map.webp";
import platPlanLots67910 from "../assets/site/lots-6-7-9-10-plat-plan.webp";

// Lot 4 — real photography of the lot. The first three come from the marked-up
// PDFs (boundary aerial is the cover; lot lines are approximate).
import lot4AerialBoundary from "../assets/lot4/lot4-aerial-boundary.webp";
import lot4BuildSiteMarked from "../assets/lot4/lot4-build-site-marked.webp";
import lot4Aerial from "../assets/lot4/lot4-aerial.webp";
import lot4ShorelineView from "../assets/lot4/lot4-shoreline-view.webp";
import lot4BuildSite from "../assets/lot4/lot4-build-site.webp";
import lot4BuildSiteLake from "../assets/lot4/lot4-build-site-lake.webp";
import lot4SlopeToWater from "../assets/lot4/lot4-slope-to-water.webp";
import lot4WinterView from "../assets/lot4/lot4-winter-view.webp";

// Lot 5 — marked-up aerial (cover), build site and plat plan from the PDFs,
// then photos. Lasater-48/52 sit between Lots 4 and 5, so both lots share them.
import lot5AerialBoundary from "../assets/lot5/lot5-aerial-boundary.webp";
import lot5BuildSiteMarked from "../assets/lot5/lot5-build-site-marked.webp";
import lot5PlatPlan from "../assets/lot5/lot5-plat-plan.webp";
import lot5LakeCove from "../assets/lot5/lot5-lake-cove.webp";
import lot5WoodedSlope from "../assets/lot5/lot5-wooded-slope.webp";
import lot5AerialTrees from "../assets/lot5/lot5-aerial-trees.webp";

// Lot 6 — marked-up aerial (cover) and build site from the PDFs, then photos.
import lot6AerialBoundary from "../assets/lot6/lot6-aerial-boundary.webp";
import lot6BuildSiteMarked from "../assets/lot6/lot6-build-site-marked.webp";
import lot6CoveAerial from "../assets/lot6/lot6-cove-aerial.webp";
import lot6CoveView from "../assets/lot6/lot6-cove-view.webp";
import lot6Hillside from "../assets/lot6/lot6-hillside.webp";
import lot6HillsideHomes from "../assets/lot6/lot6-hillside-homes.webp";
import lot6ClearedSlope from "../assets/lot6/lot6-cleared-slope.webp";
import lot6Wooded from "../assets/lot6/lot6-wooded.webp";
import lot6Road from "../assets/lot6/lot6-road.webp";

export type LotStatus = "Available" | "Reserved" | "Sold";

export interface Lot {
  gallery: string[];
  id: string;
  name: string;
  status: LotStatus;
  price: string;
  acreage: string;
  shoreline: string;
  viewType: "Lakefront" | "Lakeview";
  image: string;
  /**
   * Map pin [latitude, longitude]. Lots 4 and 5 are the centre of their Boone
   * County parcels (Lakeview Estates, parcels 360-00004-000 / 360-00005-000).
   * Lots 6, 9 and 10 are not split out in county records yet, so they are placed
   * from the community site map and are approximate until surveyed coordinates
   * are available.
   */
  coordinates?: [number, number];
  coordinatesApproximate?: boolean;
  /** Optional caption per gallery photo, same order as `gallery`. */
  galleryCaptions?: string[];
  isPlaceholderImage?: boolean;
  description: string;
}


const INFRASTRUCTURE_NOTE =
  "This lot is accessible by a paved road with power, water, and high-speed fiber internet already run to the property corner. Department of Health-approved lateral field layouts are in place for straightforward septic permitting, and no additional permits or inspections are required to build in Boone County, Arkansas — construction can begin as soon as closing is complete.";

export const LOTS: Lot[] = [
  {
    id: "lot-4",
    coordinates: [36.492109, -93.290149],
    name: "Lot 4",
    status: "Available",
    price: "Price on Request",
    acreage: "1.2 acres",
    shoreline: "210 ft shoreline",
    viewType: "Lakefront",
    image: lot4AerialBoundary,
    description: INFRASTRUCTURE_NOTE,
    gallery: [
      lot4AerialBoundary,
      lot4BuildSiteMarked,
      siteMapLots456,
      communityMap,
      lot4Aerial,
      lot4ShorelineView,
      lot4BuildSite,
      lot4BuildSiteLake,
      lot4SlopeToWater,
      lot4WinterView,
    ],
    galleryCaptions: [
      "Lot 4 boundary — 1.2 acres on Table Rock Lake",
      "Lot 4 build site, looking toward the lake",
      "Site map — Lots 4, 5 and 6 (lot lines approximate; refer to survey)",
      "Community map — Ledge Rock at Cricket Creek",
      "Aerial view of the lake and cove",
      "Looking down to the shoreline",
      "Cleared build site",
      "Build site with lake view",
      "Gentle slope down to the water",
      "Winter view of the lake",
    ],
  },
  {
    id: "lot-5",
    coordinates: [36.492077, -93.289695],
    name: "Lot 5",
    status: "Available",
    price: "Price on Request",
    acreage: "1.33 acres",
    shoreline: "Lake access via Dock Road",
    viewType: "Lakefront",
    image: lot5AerialBoundary,
    description: INFRASTRUCTURE_NOTE,
    gallery: [
      lot5AerialBoundary,
      lot5BuildSiteMarked,
      lot5PlatPlan,
      siteMapLots456,
      communityMap,
      lot5LakeCove,
      lot4ShorelineView,
      lot5WoodedSlope,
      lot4SlopeToWater,
      lot5AerialTrees,
    ],
    galleryCaptions: [
      "Lot 5 boundary — 1.33 acres on Table Rock Lake",
      "Lot 5 build site, looking toward the lake",
      "Lot 5 plat plan — approx. 1.33 acres, building area approx. 24,850 sq ft (flowage easement restrictions apply)",
      "Site map — Lots 4, 5 and 6 (lot lines approximate; refer to survey)",
      "Community map — Ledge Rock at Cricket Creek",
      "View of the cove and rocky shoreline",
      "Looking down to the shoreline",
      "Wooded slope across the lot",
      "Gentle slope down to the water",
      "Overhead view of the lot's trees",
    ],
  },
  {
    id: "lot-6",
    coordinates: [36.491948, -93.289131],
    coordinatesApproximate: true,
    name: "Lot 6",
    status: "Available",
    price: "Price on Request",
    acreage: "2.06 acres",
    shoreline: "180 ft shoreline",
    viewType: "Lakefront",
    image: lot6AerialBoundary,
    description: INFRASTRUCTURE_NOTE,
    gallery: [
      lot6AerialBoundary,
      lot6BuildSiteMarked,
      platPlanLots67910,
      siteMapLots456,
      communityMap,
      lot6CoveAerial,
      lot6CoveView,
      lot6Hillside,
      lot6HillsideHomes,
      lot6ClearedSlope,
      lot6Wooded,
      lot5WoodedSlope,
      lot6Road,
    ],
    galleryCaptions: [
      "Lot 6 boundary — 2.06 acres (lot lines approximate; refer to survey)",
      "Lot 6 build site, looking toward the cove and docks",
      "Plat plan — Lots 6, 7, 9 and 10; Lot 6 is approx. 2.06 acres (flowage easement restrictions apply)",
      "Site map — Lots 4, 5 and 6 (lot lines approximate; refer to survey)",
      "Community map — Ledge Rock at Cricket Creek",
      "Aerial view of the cove below the lot",
      "View of the cove through the trees",
      "Open hillside with lake-country views",
      "Hillside looking across the valley",
      "Cleared slope on the lot",
      "Mature hardwoods on the lot",
      "Wooded slope along the lot line",
      "Paved road frontage",
    ],
  },
  {
    id: "lot-9",
    coordinates: [36.491016, -93.288294],
    coordinatesApproximate: true,
    name: "Lot 9",
    status: "Available",
    price: "Price on Request",
    acreage: "1.3 acres",
    shoreline: "180 ft shoreline",
    viewType: "Lakefront",
    // Community aerial with lot lines until Lot 9 has its own photography.
    image: communityMap,
    description: INFRASTRUCTURE_NOTE,
    gallery: [communityMap, lot9Photo, lotPhoto3, lotPhoto1],
    galleryCaptions: ["Community aerial with lot lines; Lot 9 is on the south side of Ledge Rock Lane"],
  },
  {
    id: "lot-10",
    coordinates: [36.491016, -93.289099],
    coordinatesApproximate: true,
    name: "Lot 10",
    status: "Available",
    price: "Price on Request",
    acreage: "1.0 acres",
    shoreline: "Lake access via Dock Road",
    viewType: "Lakeview",
    // Community aerial with lot lines until Lot 10 has its own photography.
    image: communityMap,
    description: INFRASTRUCTURE_NOTE,
    gallery: [communityMap, lotPhoto3, lotPhoto1, lotPhoto2],
    galleryCaptions: ["Community aerial with lot lines; Lot 10 is on the south side of Ledge Rock Lane"],
  },
];

export const STATUS_STYLES: Record<LotStatus, string> = {
  Available: "bg-primary text-white",
  Reserved: "bg-tertiary text-white",
  Sold: "bg-neutral text-white",
};

export function getLotById(id: string): Lot | undefined {
  return LOTS.find((lot) => lot.id === id);
}