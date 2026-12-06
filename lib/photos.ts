import fs from "node:fs";
import path from "node:path";

/**
 * Looks in the public/images folder for a photo with this name
 * (for example "headshot" finds headshot.jpg, headshot.png or headshot.webp).
 * If the photo is there, the site shows it. If not, it shows the "TS" placeholder.
 */
export function findPhoto(name: string): string | null {
  for (const ext of ["jpg", "jpeg", "png", "webp"]) {
    const file = path.join(process.cwd(), "public", "images", `${name}.${ext}`);
    if (fs.existsSync(file)) return `/images/${name}.${ext}`;
  }
  return null;
}
