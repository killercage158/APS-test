import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const FONTS = [
  { family: "text", weight: "Light", file: "MaerskText-Light.woff2" },
  { family: "text", weight: "Regular", file: "MaerskText-Regular.woff2" },
  { family: "text", weight: "Medium", file: "MaerskText-Medium.woff2" },
  { family: "text", weight: "SemiBold", file: "MaerskText-SemiBold.woff2" },
  { family: "text", weight: "Bold", file: "MaerskText-Bold.woff2" },
  { family: "headline", weight: "Light", file: "MaerskHeadline-Light.woff2" },
  { family: "headline", weight: "Regular", file: "MaerskHeadline-Regular.woff2" },
  { family: "headline", weight: "Bold", file: "MaerskHeadline-Bold.woff2" },
];

const outDir = path.resolve("src/app/fonts");

async function download(font) {
  const url = `https://assets.maerskline.com/mds/fonts/${font.family}/${font.file}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed ${url}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(path.join(outDir, font.file), buf);
  console.log(`Downloaded ${font.file} (${buf.length} bytes)`);
}

await mkdir(outDir, { recursive: true });
await Promise.all(FONTS.map(download));
console.log("Done.");
