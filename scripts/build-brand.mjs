/**
 * Build all brand assets from the two supplied Essencea logo lockups:
 *
 *   ../essencea_logo_in_light_colour.png  white wordmark — for dark backgrounds
 *   ../essencea_logo_in dark_colour.png   black wordmark — for light backgrounds
 *
 * Both are stacked lockups (gold "e" mark over the wordmark over the
 * UNISEX SALON tagline, ~1.46:1). The navbar needs a landscape lockup, so the
 * bands are detected and recomposed side by side:
 *
 *   public/brand/logo-horizontal-light.png   mark left, wordmark right (white)
 *   public/brand/logo-horizontal-dark.png    mark left, wordmark right (black)
 *   public/brand/logo-stacked-light.png      trimmed stacked original
 *   public/brand/logo-stacked-dark.png       trimmed stacked original
 *
 * Also emits the app icons from the bare mark (favicon.ico is a PNG-in-ICO,
 * which every modern browser accepts) and optimises the staff photos.
 *
 * Run: node scripts/build-brand.mjs
 */
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { writeFile } from "node:fs/promises";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUB = join(root, "public");
const APP = join(root, "src", "app");

const VARIANTS = [
  {
    name: "light",
    src: join(root, "..", "essencea_logo_in_light_colour.png"),
  },
  {
    name: "dark",
    src: join(root, "..", "essencea_logo_in dark_colour.png"),
  },
];

const transparent = { r: 0, g: 0, b: 0, alpha: 0 };

/** Rows with real ink, so stacked bands can be sliced without hard-coded px. */
async function detectBands(buf) {
  const { data, info } = await sharp(buf)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const thresh = info.width * 0.01;
  const bands = [];
  let start = -1;
  for (let y = 0; y < info.height; y++) {
    let covered = 0;
    for (let x = 0; x < info.width; x++) {
      if (data[(y * info.width + x) * 4 + 3] > 24) covered++;
    }
    if (covered > thresh && start === -1) start = y;
    if (covered <= thresh && start !== -1) {
      bands.push([start, y - 1]);
      start = -1;
    }
  }
  if (start !== -1) bands.push([start, info.height - 1]);
  if (bands.length !== 3) {
    throw new Error(`expected 3 bands (mark/wordmark/tagline), got ${bands.length}`);
  }
  return bands;
}

/** Crop a band out of the trimmed source and trim it horizontally too. */
async function sliceBand(src, band, width) {
  return sharp(src)
    .extract({ left: 0, top: band[0], width, height: band[1] - band[0] + 1 })
    .trim({ background: transparent, threshold: 8 })
    .png()
    .toBuffer();
}

for (const variant of VARIANTS) {
  const trimmed = await sharp(variant.src)
    .ensureAlpha()
    .trim({ background: transparent, threshold: 8 })
    .png()
    .toBuffer();
  const meta = await sharp(trimmed).metadata();
  const bands = await detectBands(trimmed);

  const mark = await sliceBand(trimmed, bands[0], meta.width);
  const word = await sliceBand(trimmed, bands[1], meta.width);
  const tag = await sliceBand(trimmed, bands[2], meta.width);

  // ---- stacked: the trimmed original, capped at a sensible serving size ----
  await sharp(trimmed)
    .resize({ width: 900 })
    .webp({ quality: 88 })
    .toFile(join(PUB, "brand", `logo-stacked-${variant.name}.webp`));

  // ---- horizontal lockup -------------------------------------------------
  const H = 320;
  const PAD = 12;
  const markH = H - PAD * 2;
  const markMeta = await sharp(mark).metadata();
  const markW = Math.round((markMeta.width / markMeta.height) * markH);

  // Wordmark sized off the mark so the pair keeps the stacked proportions.
  const wordH = Math.round(markH * 0.34);
  const tagH = Math.round(markH * 0.1);
  const textGap = Math.round(wordH * 0.3);

  const wordR = await sharp(word).resize({ height: wordH }).png().toBuffer();
  const tagR = await sharp(tag).resize({ height: tagH }).png().toBuffer();
  const wordW = (await sharp(wordR).metadata()).width;
  const tagW = (await sharp(tagR).metadata()).width;
  const textW = Math.max(wordW, tagW);
  const textH = wordH + textGap + tagH;

  const GAP = Math.round(markH * 0.1);
  const W = PAD * 2 + markW + GAP + textW;
  const textLeft = PAD + markW + GAP;
  const textTop = Math.round((H - textH) / 2);

  await sharp({ create: { width: W, height: H, channels: 4, background: transparent } })
    .composite([
      { input: await sharp(mark).resize(markW, markH).png().toBuffer(), left: PAD, top: PAD },
      { input: wordR, left: textLeft + Math.round((textW - wordW) / 2), top: textTop },
      {
        input: tagR,
        left: textLeft + Math.round((textW - tagW) / 2),
        top: textTop + wordH + textGap,
      },
    ])
    .webp({ quality: 88 })
    .toFile(join(PUB, "brand", `logo-horizontal-${variant.name}.webp`));

  console.log(`${variant.name}: stacked 900w webp, horizontal ${W}x${H} webp`);

  // ---- icons from the bare mark (identical in both variants; use light) ---
  if (variant.name === "light") {
    await sharp(mark)
      .resize(512, 512, { fit: "contain", background: transparent })
      .png()
      .toFile(join(APP, "icon.png"));

    await sharp(mark)
      .resize(160, 160, { fit: "contain", background: transparent })
      .extend({ top: 10, bottom: 10, left: 10, right: 10, background: { r: 29, g: 38, b: 27, alpha: 1 } })
      .flatten({ background: { r: 29, g: 38, b: 27 } })
      .png()
      .toFile(join(APP, "apple-icon.png"));

    // favicon.ico: a 32px PNG wrapped in the 22-byte ICO container.
    const png32 = await sharp(mark)
      .resize(32, 32, { fit: "contain", background: transparent })
      .png()
      .toBuffer();
    const header = Buffer.alloc(6);
    header.writeUInt16LE(0, 0); // reserved
    header.writeUInt16LE(1, 2); // type: icon
    header.writeUInt16LE(1, 4); // one image
    const entry = Buffer.alloc(16);
    entry.writeUInt8(32, 0); // width
    entry.writeUInt8(32, 1); // height
    entry.writeUInt8(0, 2); // palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // planes
    entry.writeUInt16LE(32, 6); // bit depth
    entry.writeUInt32LE(png32.length, 8);
    entry.writeUInt32LE(22, 10); // data offset
    await writeFile(join(APP, "favicon.ico"), Buffer.concat([header, entry, png32]));
    console.log("icons written (icon.png, apple-icon.png, favicon.ico)");
  }
}

// ---- staff photos ---------------------------------------------------------
const team = [
  ["../Name Rohit kumar Hairdresser hairstylie.jpeg", "rohit.jpg"],
  ["../Name Kavya hair skin and makeup.jpeg", "kavya.jpg"],
  ["../Krity Nail artist.jpeg", "krity.jpg"],
  ["../Nidhi makeup and beautician.jpeg", "nidhi.jpg"],
];
for (const [src, out] of team) {
  await sharp(join(root, src))
    .resize({ height: 1100, withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(join(PUB, "team", out));
  console.log(`team/${out}`);
}
