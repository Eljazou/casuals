// Turns the brand logo (black ink on paper) into transparent PNGs for the dark site:
//  - public/brand/logo-light.png : bone-coloured ink on transparent (for dark backgrounds)
//  - public/brand/logo-dark.png  : black ink on transparent
//  - public/brand/logo-original.jpeg : untouched source
import sharp from "sharp";
import { mkdirSync, copyFileSync } from "node:fs";

const src = process.argv[2] ?? "public/brand/logo-original.jpeg";
mkdirSync("public/brand", { recursive: true });
if (src !== "public/brand/logo-original.jpeg") copyFileSync(src, "public/brand/logo-original.jpeg");

const { data, info } = await sharp(src).greyscale().raw().toBuffer({ resolveWithObject: true });

function build(rgb) {
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const l = data[i];
    // paper is ~235+, ink is ~20-60. Map luminance to alpha with a soft threshold.
    let a = (225 - l) / (225 - 70);
    a = Math.max(0, Math.min(1, a));
    out[i * 4] = rgb[0];
    out[i * 4 + 1] = rgb[1];
    out[i * 4 + 2] = rgb[2];
    out[i * 4 + 3] = Math.round(a * 255);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).trim().png();
}

await build([236, 230, 218]).toFile("public/brand/logo-light.png");
await build([12, 11, 10]).toFile("public/brand/logo-dark.png");

// Compact mark without the tagline line (for the header and garment prints)
for (const [name, rgb] of [["mark-light", [236, 230, 218]], ["mark-dark", [12, 11, 10]]]) {
  const buf = await build(rgb).toBuffer();
  const meta = await sharp(buf).metadata();
  await sharp(buf)
    .extract({ left: 0, top: 0, width: meta.width, height: Math.round(meta.height * 0.905) })
    .trim()
    .toFile(`public/brand/${name}.png`);
}

// Square favicon/icon from the light version on ink
const light = await build([236, 230, 218]).resize(420, 420, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
await sharp({ create: { width: 512, height: 512, channels: 4, background: "#0c0b0a" } })
  .composite([{ input: light, gravity: "center" }])
  .png()
  .toFile("app/icon.png");

console.log("logos written", info.width, "x", info.height);
