// Writes one finished HTML file per page, plus robots.txt and, once live, the sitemap.
import { readFile, rm, writeFile } from "node:fs/promises";

const { live, paths, render, url } = await import("../.ssr/entry-server.js");
const dist = new URL("../dist/", import.meta.url);
const template = await readFile(new URL("index.html", dist), "utf8");
for (const marker of ["<!--head-->", "<!--app-->"])
  if (!template.includes(marker)) throw new Error(`${marker} missing in dist/index.html`);
if (live && !url) throw new Error("site.live is true but site.url is empty");

for (const path of [...paths, "/404"]) {
  const { head, body } = render(path);
  if (live && body.includes("[DOPLNIŤ")) throw new Error(`${path} still has a [DOPLNIŤ] gap`);
  const html = template.replace("<!--head-->", () => head).replace("<!--app-->", () => body);
  await writeFile(new URL(path === "/" ? "index.html" : `${path.slice(1)}.html`, dist), html);
}

await writeFile(new URL("robots.txt", dist), `User-agent: *\nAllow: /\n${live ? `\nSitemap: ${url}/sitemap.xml\n` : ""}`);
if (live)
  await writeFile(
    new URL("sitemap.xml", dist),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
      .map((path) => `  <url><loc>${url}${path}</loc></url>`)
      .join("\n")}\n</urlset>\n`,
  );
await rm(new URL("../.ssr", import.meta.url), { recursive: true });
