import { useLocation } from "react-router";
import { ADMIN_SEO, isPrivatePath, NOT_FOUND_SEO, PAGE_SEO } from "../seo/pages";
import { useSeo } from "../seo/useseo";

/**
 * Applies search metadata for the current route. Lot and property pages set
 * their own (they know the listing), so this skips /properties/:id.
 */
export default function RouteSeo() {
  const { pathname } = useLocation();
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  const isListing = /^\/properties\/[^/]+$/.test(path);
  const meta = isListing
    ? null
    : (PAGE_SEO[path] ?? (isPrivatePath(path) ? ADMIN_SEO : NOT_FOUND_SEO));

  useSeo(meta);
  return null;
}
