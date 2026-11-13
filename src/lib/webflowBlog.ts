// Blog cards and templates in the live Webflow site's markup (src/webflow/blog-*.html).
import type { CollectionEntry } from "astro:content";
import { getImage } from "astro:assets";
import { postHref } from "./data/blog";
import indexTemplate from "../webflow/blog-index.html?raw";
import postTemplate from "../webflow/blog-post.html?raw";

export { indexTemplate, postTemplate };

/** Webflow's "MMMM D, YYYY" date, in UTC (posts are dated T00:00Z). */
export const wfDate = (d: Date) => d.toLocaleDateString("en-US", { timeZone: "UTC", year: "numeric", month: "long", day: "numeric" });

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function thumbUrl(post: CollectionEntry<"blog">, width = 1080) {
  const t = post.data.postThumbnail;
  if (!t) return "";
  return (await getImage({ src: t, width: Math.min(width, t.width) })).src;
}

/** One card, exactly as Webflow renders a Blogs collection item (wid = the list's data-w-id for its hover interaction). */
export async function card(post: CollectionEntry<"blog">, wid: string) {
  const img = await thumbUrl(post, 800);
  const summary = post.data.postSummary ?? "";
  return (
    `<div data-w-id="${wid}" role="listitem" class="card blog-post w-dyn-item"><a href="${postHref(post)}" class="blog-post-wrapper w-inline-block">` +
    (img ? `<img alt="" src="${img}" class="blog-post-image">` : `<img alt="" src="" class="blog-post-image w-dyn-bind-empty">`) +
    `<div class="card-content"><div class="blog-post-date">${wfDate(post.data.pubDate)}</div><h3 class="blog-post-title">${esc(post.data.name)}</h3>` +
    (summary ? `<p>${esc(summary)}</p>` : `<p class="w-dyn-bind-empty"></p>`) +
    `<div class="read-more-wrap"><div class="read-more-link">Read More</div><img src="/images/site/5ee7d5c5a1d2993cb2e41db7_large-arrow-icon.svg" alt="" class="arrow-large"></div></div></a></div>`
  );
}
