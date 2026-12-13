import { createServer } from "node:http";
import { createReadStream, statSync } from "node:fs";
import { extname, resolve, sep } from "node:path";
const root = resolve(process.argv[2] || "out"),
  port = Number(process.argv[3] || 3187),
  base = process.argv[4] || "";
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
  ".json": "application/json",
};
createServer((req, res) => {
  let file,
    status = 200;
  try {
    const p = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    if (base && !p.startsWith(base + "/")) throw Error("base");
    file = resolve(root, "." + p.slice(base.length));
    if (!file.startsWith(root + sep) && file !== root) throw Error("path");
    if (statSync(file).isDirectory()) file = resolve(file, "index.html");
    if (!statSync(file).isFile()) throw Error("file");
  } catch {
    file = resolve(root, "404.html");
    status = 404;
  }
  res.writeHead(status, {
    "Content-Type": types[extname(file)] || "application/octet-stream",
  });
  createReadStream(file)
    .on("error", () => res.end())
    .pipe(res);
}).listen(port, "127.0.0.1", () =>
  console.log("http://127.0.0.1:" + port + base + "/"),
);
