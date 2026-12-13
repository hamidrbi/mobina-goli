import { readFile, readdir, stat } from "node:fs/promises";
import { resolve, join } from "node:path";
const root = resolve(process.argv[2] || "out"),
  base = process.argv[3] || "";
const html = (await readdir(root, { recursive: true })).filter((p) =>
  p.endsWith(".html"),
);
const issues = [],
  paths = new Map();
for (const file of html) {
  const body = await readFile(join(root, file), "utf8");
  for (const [, value] of body.matchAll(/(?:href|src)="(\/[^"/][^"]*)"/g)) {
    const path = value.split(/[?#]/)[0];
    if (base && !path.startsWith(base + "/")) {
      issues.push(file + " " + path);
      continue;
    }
    if (!paths.has(path)) {
      const target = resolve(root, "." + path.slice(base.length));
      paths.set(
        path,
        await stat(target)
          .then(
            (s) =>
              s.isFile() ||
              stat(join(target, "index.html")).then((f) => f.isFile()),
          )
          .catch(() => false),
      );
    }
    if (!paths.get(path)) issues.push(file + " " + path);
  }
}
console.log(
  JSON.stringify({ html: html.length, targets: paths.size, issues }, null, 2),
);
process.exitCode = issues.length ? 1 : 0;
