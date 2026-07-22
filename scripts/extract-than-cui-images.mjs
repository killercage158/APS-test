import { readFileSync, writeFileSync } from "node:fs";

const srcPath = "C:/Users/ADMIN/Downloads/APS-Landing-ThanCui-Redesign.html";
const content = readFileSync(srcPath, "utf-8");

const re = /data:image\/(png|jpeg|jpg);base64,([A-Za-z0-9+/=]+)/g;
const matches = [...content.matchAll(re)];
console.log(`Found ${matches.length} embedded images`);

const names = [
  "logo-header.png",
  "hero-photo.jpg",
  "zigzag-1.jpg",
  "zigzag-2.jpg",
  "about-1.jpg",
  "about-2.jpg",
  "logo-footer.png",
];
const outDir = "D:/website-clone/public/images/than-cui-landing";

matches.forEach((m, i) => {
  const ext = m[1];
  const data = m[2];
  const name = names[i] || `image-${i}.${ext}`;
  const raw = Buffer.from(data, "base64");
  writeFileSync(`${outDir}/${name}`, raw);
  console.log(name, raw.length, "bytes");
});
