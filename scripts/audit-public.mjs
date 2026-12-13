import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { join, sep } from "node:path";
const root = "pages-out";
const site = new URL(
  process.env.QA_SITE || "https://hamidrbi.github.io/mobina-goli/",
);
const xml = await fetch(new URL("sitemap.xml", site)).then((r) => {
  if (!r.ok) throw Error("Sitemap HTTP " + r.status);
  return r.text();
});
const routes = [...xml.matchAll(/<loc>(.*?)<\/loc>/gs)].map(
  ([, u]) => new URL(u).pathname,
);
if (routes.length !== 45 || new Set(routes).size !== 45)
  throw Error("Unexpected route count");
const files = (await readdir(root, { recursive: true, withFileTypes: true }))
  .filter(
    (d) => d.isFile() && !d.name.endsWith(".html") && d.name !== ".nojekyll",
  )
  .map((d) => join(d.parentPath, d.name).slice(root.length + 1));
const jobs = [
  ...routes.map((path) => ({ path, url: new URL(path, site) })),
  ...files.map((file) => ({
    file,
    url: new URL(file.split(sep).map(encodeURIComponent).join("/"), site),
  })),
];
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
let cursor = 0;
const errors = [];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (cursor < jobs.length) {
      const job = jobs[cursor++];
      try {
        const r = await fetch(job.url, {
          redirect: "error",
          signal: AbortSignal.timeout(20000),
        });
        if (!r.ok) throw Error("HTTP " + r.status);
        const body = Buffer.from(await r.arrayBuffer());
        if (job.file) {
          if (hash(body) !== hash(await readFile(join(root, job.file))))
            throw Error("SHA-256 mismatch");
        } else if (
          !body.toString().includes("<h1") ||
          !/<meta name="robots" content="[^"]*noindex/.test(body.toString())
        )
          throw Error("Missing heading or noindex");
      } catch (e) {
        errors.push({ url: job.url.pathname, error: e.message });
      }
    }
  }),
);
console.log(
  JSON.stringify(
    { routes: routes.length, files: files.length, errors },
    null,
    2,
  ),
);
process.exitCode = errors.length ? 1 : 0;
