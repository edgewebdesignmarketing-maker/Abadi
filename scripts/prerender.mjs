// Writes the finished HTML at build time, so content shows and gets indexed without JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";

const { render } = await import("../.ssr/entry-server.js");
const file = new URL("../dist/index.html", import.meta.url);
const template = await readFile(file, "utf8");
for (const marker of ["<!--head-->", "<!--app-->"])
  if (!template.includes(marker)) throw new Error(`${marker} missing in dist/index.html`);

const { head, body } = render();
await writeFile(file, template.replace("<!--head-->", () => head).replace("<!--app-->", () => body));
await rm(new URL("../.ssr", import.meta.url), { recursive: true });
