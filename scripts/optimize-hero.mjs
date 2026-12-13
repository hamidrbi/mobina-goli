import sharp from "sharp";
const source = "public/images/hero.webp";
const { width, height } = await sharp(source).metadata();
const cropWidth = Math.round(height * 0.76);
const left = Math.round((width - cropWidth) * 0.24);
await sharp(source)
  .extract({ left, top: 0, width: cropWidth, height })
  .resize({ width: 720, withoutEnlargement: true })
  .avif({ quality: 61, effort: 7 })
  .toFile("public/images/hero-mobile.avif");
await sharp(source)
  .avif({ quality: 64, effort: 7 })
  .toFile("public/images/hero-desktop.avif");
