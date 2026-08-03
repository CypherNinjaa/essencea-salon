/**
 * Build the Essencea logo lockup from the supplied icon-only mark.
 *
 * The reference template's logo asset (hairlux.svg) is a 155x50 landscape
 * lockup — mark plus wordmark — dropped into a fixed .logo box (150x50) and
 * .footer-logo box (155x50). The supplied Essencea artwork is an icon only and
 * near-square (608x641 of content), so using it raw would render ~47px wide and
 * silently drop the salon name from the navbar. This composes the same shape of
 * lockup the reference ships, in the same light/dark pair:
 *
 *   essencea-logo-dark.png   dark wordmark, for light backgrounds
 *   essencea-logo-light.png  white wordmark, for the dark navbar/footer
 *
 * It also emits the app icons from the bare mark.
 *
 * Run: node scripts/build-logo.mjs
 */
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
/** Build input, kept out of public/ so the 1.4 MB original is never served. */
const SRC = join(root, "assets", "essencea-mark.png");
const PUB = join(root, "public");
const APP = join(root, "src", "app");

/** 4x the reference 155x50 box, so the lockup stays sharp on retina. */
const W = 620;
const H = 200;
const PAD = 6;
const GAP = 24;
/**
 * Wordmark colours: primary-1 for light backgrounds, white for the navbar.
 *
 * `liftFace` also recolours the mark's near-black profile silhouette. It sits
 * at ~rgb(48,48,48) and its nose and lips extend past the gold swoosh, so on
 * the primary-1 navbar (rgb(29,38,27)) those features would disappear into the
 * background. The gold is left untouched in both variants.
 */
const VARIANTS = [
  { name: "essencea-logo-dark.png", ink: "#1d261b", liftFace: false },
  { name: "essencea-logo-light.png", ink: "#fdfcfc", liftFace: true },
];

/** Below this on every channel is the silhouette rather than shadowed gold. */
const FACE_CUTOFF = 96;

/** Repaint the silhouette to a warm cream that reads against dark green. */
async function liftFace(png) {
  const { data, info } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 8) continue;
    if (Math.max(data[i], data[i + 1], data[i + 2]) < FACE_CUTOFF) {
      data[i] = 245;
      data[i + 1] = 238;
      data[i + 2] = 224;
    }
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toBuffer();
}

const transparent = { r: 0, g: 0, b: 0, alpha: 0 };

/** Render an SVG string and crop it to its own ink. */
const inked = (svg) =>
  sharp(Buffer.from(svg)).trim({ background: transparent, threshold: 0 }).png().toBuffer();

const meta = (buf) => sharp(buf).metadata();

/**
 * The wordmark is set in a serif — Ltsuperior is the reference's display face
 * but it is licensed and CDN-only, so it is deliberately not rasterised here.
 * Both fallbacks are verified present; librsvg picks the first it resolves.
 */
const FACE = "Palatino Linotype, Georgia, serif";

const wordSvg = (text, size, tracking, fill) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="${size * 2}">` +
  `<text x="20" y="${Math.round(size * 1.3)}" font-family="${FACE}" font-size="${size}"` +
  ` font-weight="500" letter-spacing="${tracking}" fill="${fill}">${text}</text></svg>`;

// Mark: crop the artwork to its content, then scale to the full lockup height.
const markFull = await sharp(SRC)
  .ensureAlpha()
  .trim({ background: transparent, threshold: 8 })
  .png()
  .toBuffer();
const markMeta = await meta(markFull);
const markH = H - PAD * 2;
const markW = Math.round((markMeta.width / markMeta.height) * markH);
const mark = await sharp(markFull).resize({ height: markH }).png().toBuffer();

for (const variant of VARIANTS) {
  const markInk = variant.liftFace ? await liftFace(mark) : mark;
  const nameRaw = await inked(wordSvg("ESSENCEA", 120, 11, variant.ink));
  const lineRaw = await inked(wordSvg("UNISEX SALON", 120, 26, variant.ink));

  // Size the two text lines off the mark so the lockup keeps its proportions
  // regardless of which serif the host actually resolved.
  const nameH = Math.round(markH * 0.34);
  const lineH = Math.round(markH * 0.1);
  const name = await sharp(nameRaw).resize({ height: nameH }).png().toBuffer();
  const line = await sharp(lineRaw).resize({ height: lineH }).png().toBuffer();
  const nameW = (await meta(name)).width;
  const lineW = (await meta(line)).width;

  // Fit mark + text block inside the padded box, shrinking as one unit if the
  // resolved font ran wide.
  const textW = Math.max(nameW, lineW);
  const textGap = Math.round(nameH * 0.28);
  const textH = nameH + textGap + lineH;
  const rawW = markW + GAP + textW;
  const scale = Math.min(1, (W - PAD * 2) / rawW);

  const s = (n) => Math.max(1, Math.round(n * scale));
  const markSW = s(markW);
  const markSH = s(markH);
  const nameSW = s(nameW);
  const nameSH = s(nameH);
  const lineSW = s(lineW);
  const lineSH = s(lineH);
  const gapS = s(GAP);
  const textSH = s(textH);

  const contentW = markSW + gapS + Math.max(nameSW, lineSW);
  const left = Math.round((W - contentW) / 2);
  const textLeft = left + markSW + gapS;
  const textTop = Math.round((H - textSH) / 2);

  await sharp({ create: { width: W, height: H, channels: 4, background: transparent } })
    .composite([
      {
        input: await sharp(markInk).resize(markSW, markSH).png().toBuffer(),
        left,
        top: Math.round((H - markSH) / 2),
      },
      {
        input: await sharp(name).resize(nameSW, nameSH).png().toBuffer(),
        left: textLeft,
        top: textTop,
      },
      {
        input: await sharp(line).resize(lineSW, lineSH).png().toBuffer(),
        left: textLeft,
        top: textTop + nameSH + s(textGap),
      },
    ])
    .png()
    .toFile(join(PUB, variant.name));

  console.log(`${variant.name}  ${W}x${H}  mark ${markSW}x${markSH}  name ${nameSW}x${nameSH}`);
}

// App icons from the bare mark. The favicon keeps transparency; apple-icon gets
// the brand dark behind it, since iOS composites home-screen icons on white.
await sharp(markFull)
  .resize(512, 512, { fit: "contain", background: transparent })
  .png()
  .toFile(join(APP, "icon.png"));

await sharp(markFull)
  .resize(160, 160, { fit: "contain", background: transparent })
  .extend({ top: 10, bottom: 10, left: 10, right: 10, background: { r: 29, g: 38, b: 27, alpha: 1 } })
  .flatten({ background: { r: 29, g: 38, b: 27 } })
  .png()
  .toFile(join(APP, "apple-icon.png"));

console.log(`mark content ${markMeta.width}x${markMeta.height} -> icons written`);
