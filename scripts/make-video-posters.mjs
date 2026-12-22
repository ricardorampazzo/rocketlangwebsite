// Builds the course-tour video covers from real course screenshots.
//
//   npm run posters
//
// For each language it writes:
//   public/videos/rocket-<language>-tour-poster.webp  1280x720, the <video> poster
//   public/og/learn-<language>.jpg                      1200x630, the share image (og:image),
//                                                       JPEG because not every network reads WebP
//
// The screenshot is centered on the navy background without cropping (fit: "contain"), with an
// inner margin. Nothing is drawn on top: the video's own controls show the play button.
// Not part of the build: the generated images are committed.

import { statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));

const BACKGROUND = { r: 0x00, g: 0x30, b: 0x49, alpha: 1 }; // #003049
const MARGIN = 40;

const LANGUAGES = [
  { language: "spanish", screenshot: "public/screenshots/es-04-role-playing.webp" },
  { language: "french", screenshot: "public/screenshots/fr-04-role-playing.webp" },
];

/** Screenshot centered on the background, scaled to fit inside the margins. */
async function compose(screenshot, width, height) {
  const inner = await sharp(root(screenshot))
    .resize({
      width: width - 2 * MARGIN,
      height: height - 2 * MARGIN,
      fit: "contain",
      background: BACKGROUND,
    })
    .toBuffer();

  return sharp({ create: { width, height, channels: 3, background: BACKGROUND } }).composite([
    { input: inner, gravity: "center" },
  ]);
}

const kb = (path) => `${(statSync(root(path)).size / 1024).toFixed(1)} KB`;

for (const { language, screenshot } of LANGUAGES) {
  const poster = `public/videos/rocket-${language}-tour-poster.webp`;
  await (await compose(screenshot, 1280, 720)).webp({ quality: 80 }).toFile(root(poster));

  const og = `public/og/learn-${language}.jpg`;
  await (await compose(screenshot, 1200, 630)).jpeg({ quality: 82, mozjpeg: true }).toFile(root(og));

  console.log(`${poster}  ${kb(poster)}`);
  console.log(`${og}  ${kb(og)}`);
}
