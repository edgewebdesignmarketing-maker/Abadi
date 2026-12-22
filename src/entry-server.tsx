import { renderToString } from "react-dom/server";
import App, { notFound, pages } from "./App";
import { jsonLd, site } from "./site";

export const paths = Object.keys(pages);
export const { live, url } = site;

export function render(path: string) {
  const { title, description } = pages[path] ?? notFound;
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    live && path in pages ? `<link rel="canonical" href="${url}${path}" />` : `<meta name="robots" content="noindex" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="de_AT" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    live && `<meta property="og:image" content="${url}/images/ordination-1600.webp" />`,
    path === "/" && `<script type="application/ld+json">${JSON.stringify(live ? { ...jsonLd, url } : jsonLd)}</script>`,
  ];
  return { head: head.filter(Boolean).join("\n    "), body: renderToString(<App path={path} />) };
}
