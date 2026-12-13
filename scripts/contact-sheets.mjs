import sharp from "sharp";
import { readdir } from "node:fs/promises";
const folder = "qa/public-visual";
for (const group of ["desktop", "iphone-13"]) {
  const files = (await readdir(folder))
    .filter((f) => f.startsWith(group + "-"))
    .sort();
  if (files.length !== 45) throw Error(group + " expected 45 screenshots");
  const items = await Promise.all(
    files.map(async (file, i) => {
      const source = sharp(folder + "/" + file);
      const meta = await source.metadata();
      const tile = await source
        .extract({
          left: 0,
          top: 0,
          width: meta.width,
          height: Math.min(
            meta.height,
            Math.round(meta.width * (group === "desktop" ? 0.86 : 1.75)),
          ),
        })
        .resize(180, 195, { fit: "contain", background: "#f8f5ef" })
        .png()
        .toBuffer();
      return { input: tile, top: Math.floor(i / 9) * 195, left: (i % 9) * 180 };
    }),
  );
  await sharp({
    create: { width: 1620, height: 975, channels: 3, background: "#e8eee4" },
  })
    .composite(items)
    .webp({ quality: 86 })
    .toFile("qa/public-" + group + "-sheet.webp");
}
