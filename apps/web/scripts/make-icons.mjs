// Makes every icon of The Nahwi from one drawing, in the house style "Atlas" (docs/redesign-atlas.md, "Apps and
// icons"): the logo, a deep green square with the letter nun in white (the header shows it the other way round, on its green bar).
//
//   apps/web/public/favicon.svg                 the browser tab, and the manifest's icon of any size
//   apps/web/public/icons/apple-touch-icon.png  180×180, opaque (iOS rounds the corners itself)
//   apps/web/public/icons/icon-192.png          192×192, the manifest
//   apps/web/public/icons/icon-512.png          512×512, the manifest, the logo in structured data, the Google Play icon
//   apps/web/public/icons/icon-maskable-512.png 512×512, the letter at 80% so it stays inside the safe zone (a circle
//                                               of 40% radius) whatever shape Android cuts
//   store/ios/ios/App/App/Assets.xcassets/
//     AppIcon.appiconset/AppIcon-512@2x.png     1024×1024, opaque, as the App Store wants
//     Splash.imageset/splash-*.png              the launch image, 2732×2732 (cropped to the screen): the mark small in
//                                               the middle of the white ground, and in dark mode on the dark ground the
//                                               mark as the header's bar shows it (a white square, the letter green)
//     SplashBackground.colorset                 the launch screen's own colour under the image, light and dark
//
// The letter is the header's, fitted to a 16-pixel grid: every edge falls on a multiple of 32 in the 512 box, so the
// favicon is sharp at 16 and 32 pixels; the strokes are a little heavier than the header's 34-pixel mark, which keeps
// its own drawing. Colours are the tokens of src/styles/global.css (--bar and --on-bar; --ground, light and dark, under the launch image).
//
// Run from the repository root after a change to the logo or the colours, then commit the images:
//   node apps/web/scripts/make-icons.mjs
// (needs only sharp; the iPhone app takes the new icon and launch image with its next build, store/ios/README.md).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";

const root = new URL("../../../", import.meta.url);
const sharp = createRequire(import.meta.url)("sharp");
const at = (path) => new URL(path, root).pathname;

// The header's mark, as BaseLayout draws it. If it changes, fit the new letter to the grid in LETTER below.
const HEADER = ['d="M150 200H194V328H318V200H362V372H150Z"', 'x="232" y="120" width="48" height="48"'];
const layout = readFileSync(at("apps/web/src/layouts/BaseLayout.astro"), "utf8");
for (const part of HEADER) if (!layout.includes(part)) throw new Error(`The header's logo in BaseLayout.astro has changed (${part} is gone): draw LETTER in make-icons.mjs again from it.`);

// The letter in the 512 box: the bowl (outer 256 wide and 192 high, strokes of 64, a square counter of 128) and the
// dot (64) above it, 32 apart, centred on the bowl's optical middle as the header's translate(0 10) does.
const LETTER = (fill) => `<path d="M128 192H192V320H320V192H384V384H128Z" fill="${fill}"/><rect x="224" y="96" width="64" height="64" fill="${fill}"/>`;

// The tokens, light and dark (the first :root block, and the one for the system's dark setting).
const css = readFileSync(at("apps/web/src/styles/global.css"), "utf8");
const token = (name, from = 0) => {
  const m = css.slice(from).match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})\\s*;`));
  if (!m) throw new Error(`--${name} not found in global.css`);
  return m[1].toLowerCase();
};
const darkAt = css.indexOf("@media (prefers-color-scheme: dark)");
if (darkAt < 0) throw new Error("The dark tokens of global.css were not found");
const C = { ground: token("ground"), darkGround: token("ground", darkAt), bar: token("bar"), onBar: token("on-bar") };

// The mark: a square of `size` at (x, y) on a canvas of `canvas`, the letter at `scale` (1 fills it as the favicon).
const mark = ({ canvas, ground = null, square, letter, x = 0, y = 0, size = canvas, scale = 1 }) => {
  const k = size / 512;
  const inner = `translate(${x} ${y}) scale(${k}) translate(256 256) scale(${scale}) translate(-256 -256)`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${canvas}" height="${canvas}" viewBox="0 0 ${canvas} ${canvas}">${ground ? `<rect width="${canvas}" height="${canvas}" fill="${ground}"/>` : ""}<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${square}"/><g transform="${inner}">${LETTER(letter)}</g></svg>`;
};
const png = async (svg, file) => {
  mkdirSync(new URL(".", new URL(file, root)).pathname, { recursive: true });
  await sharp(Buffer.from(svg)).removeAlpha().png({ compressionLevel: 9 }).toFile(at(file));
  console.log(file);
};

// The favicon: the same drawing as a file of its own, square corners as everywhere in Atlas.
writeFileSync(at("apps/web/public/favicon.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="${C.bar}"/>${LETTER(C.onBar)}</svg>\n`);
console.log("apps/web/public/favicon.svg");

const icon = (canvas, scale = 1) => mark({ canvas, square: C.bar, letter: C.onBar, scale });
await png(icon(180), "apps/web/public/icons/apple-touch-icon.png");
await png(icon(192), "apps/web/public/icons/icon-192.png");
await png(icon(512), "apps/web/public/icons/icon-512.png");
await png(icon(512, 0.8), "apps/web/public/icons/icon-maskable-512.png");

const assets = "store/ios/ios/App/App/Assets.xcassets/";
await png(icon(1024), `${assets}AppIcon.appiconset/AppIcon-512@2x.png`);

// The launch image: 2732 is shown cropped to the screen (aspect fill), at about 900 points on an iPhone and 1,370 on
// an iPad, so a square of 256 is some 80 points on a large iPhone and 128 on an iPad.
const S = 2732, M = 256, O = (S - M) / 2;
const light = mark({ canvas: S, ground: C.ground, square: C.bar, letter: C.onBar, x: O, y: O, size: M });
const dark = mark({ canvas: S, ground: C.darkGround, square: C.onBar, letter: C.bar, x: O, y: O, size: M });
const images = [];
for (const [scale, suffix] of [["1x", "-2"], ["2x", "-1"], ["3x", ""]]) {
  await png(light, `${assets}Splash.imageset/splash-2732x2732${suffix}.png`);
  await png(dark, `${assets}Splash.imageset/splash-dark-2732x2732${suffix}.png`);
  images.push({ idiom: "universal", filename: `splash-2732x2732${suffix}.png`, scale });
  images.push({ appearances: [{ appearance: "luminosity", value: "dark" }], idiom: "universal", filename: `splash-dark-2732x2732${suffix}.png`, scale });
}
const json = (o) => JSON.stringify(o, null, 2).replace(/":/g, '" :') + "\n";
writeFileSync(at(`${assets}Splash.imageset/Contents.json`), json({ images, info: { author: "xcode", version: 1 } }));

// The colour under the launch image (LaunchScreen.storyboard), white and in dark mode the dark ground.
const rgb = (hex) => ({ "color-space": "srgb", components: { alpha: "1.000", blue: `0x${hex.slice(5, 7).toUpperCase()}`, green: `0x${hex.slice(3, 5).toUpperCase()}`, red: `0x${hex.slice(1, 3).toUpperCase()}` } });
mkdirSync(at(`${assets}SplashBackground.colorset`), { recursive: true });
writeFileSync(at(`${assets}SplashBackground.colorset/Contents.json`), json({
  colors: [
    { color: rgb(C.ground), idiom: "universal" },
    { appearances: [{ appearance: "luminosity", value: "dark" }], color: rgb(C.darkGround), idiom: "universal" },
  ],
  info: { author: "xcode", version: 1 },
}));
console.log(`${assets}Splash.imageset/Contents.json, SplashBackground.colorset/Contents.json`);
