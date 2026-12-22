import { renderToString } from "react-dom/server";
import App from "./App";
import { description, jsonLd, title } from "./site";

export function render() {
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    // Draft: remove at launch.
    `<meta name="robots" content="noindex" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="de_AT" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
  ];
  return { head: head.join("\n    "), body: renderToString(<App />) };
}
