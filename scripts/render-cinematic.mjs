import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../site/public/", import.meta.url));
const output = join(root, "assets/cinematic");
await mkdir(output, { recursive: true });
const original = join(root, "assets/images/navio-star-bg.png");
const { data, info } = await sharp(original).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const rgba = Buffer.alloc(info.width * info.height * 4);
for (let i = 0; i < info.width * info.height; i++) {
  const light = (data[i * info.channels] + data[i * info.channels + 1] + data[i * info.channels + 2]) / 3;
  rgba.set([255, 255, 255, Math.round(Math.max(0, Math.min(1, (light - 36) / 210)) * 255)], i * 4);
}
const star = await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
  .trim().png().toBuffer();
await writeFile(join(root, "assets/icon/navio-star.png"), star);
await sharp(star).resize(48, 48, { fit: "contain", background: "#0c0b10" })
  .extend({ top: 8, bottom: 8, left: 8, right: 8, background: "#0c0b10" }).flatten({ background: "#0c0b10" })
  .png().toFile(join(root, "navio-favicon.png"));

// A seeded field keeps the same points through all frames and both aspect ratios.
let seed = 14321;
const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const points = Array.from({ length: 170 }, () => ({
  x: random(), y: random(), z: random(), phase: random() * Math.PI * 2,
}));
const clamp = (n) => Math.max(0, Math.min(1, n));
const smooth = (n) => (n = clamp(n), n * n * (3 - 2 * n));
const mix = (a, b, t) => a + (b - a) * t;
const values = (arr, p) => {
  const x = Math.min(3.9999, p * 4);
  return mix(arr[Math.floor(x)], arr[Math.floor(x) + 1], smooth(x % 1));
};
const f = (n) => n.toFixed(2);

async function renderFrame(index, mobile) {
  const p = index / 32;
  const w = mobile ? 640 : 1440;
  const h = mobile ? 960 : 900;
  const cx = w * (mobile ? values([0.5, 0.58, 0.7, 0.62, 0.5], p) : values([0.73, 0.77, 0.78, 0.73, 0.68], p));
  const cy = h * values(mobile ? [0.19, 0.25, 0.30, 0.27, 0.19] : [0.48, 0.48, 0.59, 0.52, 0.47], p);
  const starStrength = values([1, 0.02, 0, 0.12, 1], p);
  const starSize = w * (mobile ? 0.38 : 0.34) * values([1, 1.7, 0.4, 0.35, 0.7], p);
  const routeStrength = values([0.12, 0.55, 1, 1, 0.4], p);
  const field = points.slice(0, mobile ? 95 : 170).map(({ x, y, z, phase }) => {
    const px = cx + (x - 0.5) * w * (0.7 + p * 0.7) + Math.sin(phase + p * 2) * 15;
    const py = cy + (y - 0.5) * h * (0.8 + p * 0.6);
    return { x: px, y: py, z };
  });
  const dots = field.map(({ x, y, z }) => {
    const r = 0.7 + z * z * 3.1;
    const color = z > 0.68 ? "#e6a7dc" : "#a75aab";
    return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 4)}" fill="${color}" opacity=".09"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${color}" opacity="${f(0.25 + z * 0.7)}"/>`;
  }).join("");
  const links = field.flatMap((a, i) => field.slice(i + 1, i + 7).filter(b => Math.hypot(a.x-b.x,a.y-b.y) < w * 0.09)
    .map(b => `<path d="M${f(a.x)} ${f(a.y)} L${f(b.x)} ${f(b.y)}" stroke="#bc72bd" stroke-width=".8" opacity="${f(routeStrength * 0.35)}"/>`)).join("");
  const paths = Array.from({ length: 19 }, (_, i) => {
    const offset = (i - 9) / 9;
    const startX = cx + offset * w * 0.72;
    const endX = cx + offset * w * (0.02 + (1-p) * 0.08);
    const d = `M${f(startX)} ${h + 30} C${f(cx + offset*w*0.6)} ${f(h*0.78)}, ${f(cx - w*0.20 + offset*w*0.16)} ${f(cy+h*0.14)}, ${f(endX)} ${f(cy)}`;
    const opacity = routeStrength * (0.27 + (i % 4) * 0.15);
    return `<path d="${d}" fill="none" stroke="#c15bb4" stroke-width="${i % 3 === 0 ? 24 : 9}" opacity="${f(opacity*0.45)}" filter="url(#glow)"/><path d="${d}" fill="none" stroke="#bb52ab" stroke-width="${i % 3 === 0 ? 8 : 3}" opacity="${f(opacity*0.32)}"/><path d="${d}" fill="none" stroke="${i%3===0 ? "#f6ccf0" : "#c77bc4"}" stroke-width="${i%3===0 ? 2.2 : 1.1}" opacity="${f(opacity)}"/>`;
  }).join("");
  const grid = Array.from({length: 24}, (_, i) => {
    const x = w * (i - 3) / 17;
    return `<path d="M${f(x)} ${h} L${f(cx + (x-cx)*0.18)} ${f(cy)}"/>`;
  }).join("") + Array.from({length: 13}, (_, i) => {
    const y = cy + (h-cy) * Math.pow((i+1)/13, 2);
    return `<path d="M0 ${f(y)} H${w}"/>`;
  }).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs>
      <radialGradient id="halo"><stop stop-color="#e19ad8" stop-opacity=".76"/><stop offset=".16" stop-color="#a651a4" stop-opacity=".48"/><stop offset=".48" stop-color="#61345f" stop-opacity=".28"/><stop offset="1" stop-color="#0c0b10" stop-opacity="0"/></radialGradient>
      <filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
      <linearGradient id="shade"><stop stop-color="#0c0b10" stop-opacity=".8"/><stop offset=".48" stop-color="#0c0b10" stop-opacity=".25"/><stop offset="1" stop-color="#0c0b10" stop-opacity="0"/></linearGradient>
      <linearGradient id="fade" x2="0" y2="1"><stop stop-color="white" stop-opacity=".05"/><stop offset="1" stop-color="white" stop-opacity=".8"/></linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="#0c0b10"/>
    <ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(w*0.57)}" ry="${f(h*0.65)}" fill="url(#halo)" opacity="${f(0.48+starStrength*0.52)}"/>
    <g stroke="#b27bb1" stroke-width=".9" fill="none" opacity=".22">${grid}</g>
    ${links}${paths}${dots}
    <ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(w*0.22)}" ry="${f(h*0.24)}" fill="url(#halo)" opacity="${f(routeStrength*0.8)}"/>
    <rect width="100%" height="100%" fill="url(#shade)" opacity="${mobile ? ".25" : ".8"}"/>
  </svg>`;
  let frame = sharp(Buffer.from(svg));
  const layers = [];
  if (starStrength > 0.02) {
    const size = Math.round(starSize);
    const mark = await sharp(star).resize(size, size, { fit: "contain", background: "#00000000" })
      .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    for (let i = 3; i < mark.data.length; i += 4) mark.data[i] = Math.round(mark.data[i] * starStrength);
    const markPng = await sharp(mark.data, {raw: {width:size,height:size,channels:4}}).png().toBuffer();
    layers.push({input:markPng, left:Math.max(0,Math.min(w-size,Math.round(cx-size/2))), top:Math.max(0,Math.min(h-size,Math.round(cy-size/2)))});
  }
  if (layers.length) frame = frame.composite(layers);
  await frame.webp({ quality: 79, effort: 4 }).toFile(join(output, `${mobile ? "m" : "d"}-${String(index).padStart(2,"0")}.webp`));
}
for (let i = 0; i <= 32; i++) {
  await renderFrame(i, false);
  await renderFrame(i, true);
}
await sharp(join(output, "d-00.webp")).resize(1200, 630, { fit: "cover" })
  .jpeg({ quality: 85, mozjpeg: true }).toFile(join(root, "assets/navio-social.jpg"));
console.log("Rendered 66 cinematic frames and the supplied star favicon.");
