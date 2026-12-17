// Turns SeoMeta into a list of head tags. Shared by the browser (useseo.ts)
// and the build (build/seo-prerender.ts), so it stays free of DOM code.

import { DEFAULT_IMAGE_ALT, type Abs, type SeoMeta } from "./pages";
import { SITE_NAME } from "./site";

export type HeadTag =
  | { tag: "meta"; attrs: Record<string, string> }
  | { tag: "link"; attrs: Record<string, string> }
  | { tag: "script"; json: unknown };

export function headTags(meta: SeoMeta, abs: Abs): HeadTag[] {
  const url = abs(meta.path);
  const tags: HeadTag[] = [];
  const name = (key: string, content: string) => tags.push({ tag: "meta", attrs: { name: key, content } });
  const property = (key: string, content: string) => tags.push({ tag: "meta", attrs: { property: key, content } });

  name("description", meta.description);
  if (meta.keywords?.length) name("keywords", meta.keywords.join(", "));
  name("robots", meta.noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large");
  if (meta.noindex) return tags;

  tags.push({ tag: "link", attrs: { rel: "canonical", href: url } });

  property("og:type", "website");
  property("og:site_name", SITE_NAME);
  property("og:locale", "en_US");
  property("og:title", meta.title);
  property("og:description", meta.description);
  property("og:url", url);
  name("twitter:card", meta.image ? "summary_large_image" : "summary");
  name("twitter:title", meta.title);
  name("twitter:description", meta.description);

  if (meta.image) {
    const image = abs(meta.image);
    const alt = meta.imageAlt ?? DEFAULT_IMAGE_ALT;
    property("og:image", image);
    property("og:image:alt", alt);
    name("twitter:image", image);
    name("twitter:image:alt", alt);
  }

  for (const json of meta.jsonLd?.(abs) ?? []) tags.push({ tag: "script", json });
  return tags;
}

/** JSON for an inline <script>, with "<" escaped so text can't close the tag. */
export const inlineJson = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");
