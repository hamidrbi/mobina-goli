import sharp from "sharp";
import { join } from "node:path";
const folder = process.argv[2];
if (!folder) throw Error("Provide the ImageGen output folder");
const ids = {
  hero: "3d3f7127-5114-40e7-861e-ee2e232eb8bf",
  rooms: "5df32ac0-afaa-4c83-b5a0-7537752f22e2",
  first: "d82d6280-316c-48d3-86f8-783f17ed5cc1",
  second: "6fa40153-4a91-4fea-810f-ad6dd213d643",
  third: "6980c7d7-dedf-498c-8765-d061b51d849b",
  pano1: "9c87aa1f-9b76-4882-b792-7b57538fe83a",
  pano2: "4655e01a-b28a-40bc-8913-5d4d4104d797",
  pano3: "df0047a3-0d2d-43f7-96de-dd1b6c8201a6",
  panorama: "08be3ae5-5005-4845-aefb-c5a5f3ad37a9",
};
const read = (k) => sharp(join(folder, "exec-" + ids[k] + ".png"));
const output = (k) => join("public/images", k + ".webp");
for (const [key, name, width] of [
  ["hero", "hero", 1536],
  ["hero", "hero-small", 850],
  ["panorama", "panorama-0", 1650],
  ["pano1", "panorama-1", 1650],
  ["pano2", "panorama-2", 1650],
  ["pano3", "panorama-3", 1650],
])
  await read(key)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 86 })
    .toFile(output(name));
async function split(key, n, prefix, start) {
  const { width, height } = await read(key).metadata();
  await Promise.all(
    Array.from({ length: n * n }, (_, i) => {
      const x = i % n,
        y = Math.floor(i / n),
        left = Math.round((x * width) / n),
        top = Math.round((y * height) / n);
      return read(key)
        .extract({
          left,
          top,
          width: Math.round(((x + 1) * width) / n) - left,
          height: Math.round(((y + 1) * height) / n) - top,
        })
        .webp({ quality: 83 })
        .toFile(output(prefix + (i + start)));
    }),
  );
}
await split("rooms", 2, "room-", 0);
for (const [i, key] of ["first", "second", "third"].entries())
  await split(key, 4, "tile-", i * 16);
