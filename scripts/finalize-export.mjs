import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const root = base ? "pages-out" : "out";
const path = join(root, "index.html");
const html = await readFile(path, "utf8");
// Home uses ordinary document links, HTML disclosures, CSS motion and a native dialog.
if (!html.includes("data-menu-open=") || !html.includes('id="site-menu"')) {
  throw new Error("Missing static home navigation");
}
const stripped = html
  .replace(/<script\b([^>]*)>[\s\S]*?<\/script>/gi, (tag, attributes) =>
    /\btype="application\/ld\+json"/i.test(attributes) ? tag : "",
  )
  .replace(/<link\b[^>]*>/gi, (tag) =>
    /\bas="script"|\brel="modulepreload"/i.test(tag) ? "" : tag,
  );
const result = stripped.replace(
  "</body>",
  '<script defer src="' + base + '/home.js"></script></body>',
);
await writeFile(path, result);
