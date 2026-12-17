import { useEffect } from "react";
import { headTags, inlineJson } from "./head";
import type { SeoMeta } from "./pages";

/** The production origin, set at build time (see vite.config.ts). */
declare const __SITE_URL__: string;

const siteUrl = () => __SITE_URL__ || window.location.origin;

const abs = (pathOrUrl: string) => new URL(pathOrUrl, siteUrl()).href;

/** Replaces the page's SEO tags (and any pre-rendered ones) with those for `meta`. */
export function applySeo(meta: SeoMeta) {
  document.title = meta.title;
  document.head.querySelectorAll("[data-seo]").forEach((element) => element.remove());

  const fragment = document.createDocumentFragment();
  for (const tag of headTags(meta, abs)) {
    const element = document.createElement(tag.tag);
    element.setAttribute("data-seo", "");
    if (tag.tag === "script") {
      element.setAttribute("type", "application/ld+json");
      element.textContent = inlineJson(tag.json);
    } else {
      for (const [key, value] of Object.entries(tag.attrs)) element.setAttribute(key, value);
    }
    fragment.appendChild(element);
  }
  document.head.appendChild(fragment);
}

/** Sets the page's title, meta tags and structured data. Pass null to leave them as they are. */
export function useSeo(meta: SeoMeta | null) {
  const key = meta && `${meta.path}|${meta.title}|${meta.description}|${meta.image}|${meta.noindex}`;
  useEffect(() => {
    if (meta) applySeo(meta);
    // `key` captures everything that changes the output.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}
