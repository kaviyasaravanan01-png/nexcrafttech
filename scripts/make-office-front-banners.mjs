import sharp from "sharp";
import { mkdirSync } from "fs";

const logoSvg = "public/nct-logo.svg";
const outDir = "public/brand";
mkdirSync(outDir, { recursive: true });

const GOLD = "#c9a96e";
const GOLD_PALE = "#e8d5b0";
const BLACK = "#09090b";

function goldDefs() {
  return `
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e8d5b0"/>
      <stop offset="50%" stop-color="#c9a96e"/>
      <stop offset="100%" stop-color="#b8860b"/>
    </linearGradient>
    <linearGradient id="goldV" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e8d5b0"/>
      <stop offset="100%" stop-color="#b8860b"/>
    </linearGradient>
  `;
}

async function logo(size) {
  return sharp(logoSvg, { density: 500 }).resize(size, size).png().toBuffer();
}

// Landscape outdoor board — 6ft x 3ft at 150 DPI ≈ 10800 x 5400; we export 3600x1800 (print shop can upscale) plus 4:1 storefront strip
async function landscape() {
  const W = 3600;
  const H = 1800;
  const L = 820;
  const svg = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>${goldDefs()}</defs>
  <rect width="${W}" height="${H}" fill="${BLACK}"/>
  <rect x="48" y="48" width="${W - 96}" height="${H - 96}" fill="none" stroke="url(#gold)" stroke-width="8"/>
  <rect x="72" y="72" width="${W - 144}" height="${H - 144}" fill="none" stroke="${GOLD}" stroke-width="1.5" opacity="0.4"/>
  <rect x="0" y="0" width="${W}" height="12" fill="url(#gold)"/>
  <rect x="0" y="${H - 12}" width="${W}" height="12" fill="url(#gold)"/>
  <text x="1080" y="560" font-family="Arial Black, Arial, Helvetica, sans-serif" font-size="168" font-weight="900" fill="#ffffff" letter-spacing="-3">NexCraft</text>
  <text x="1080" y="730" font-family="Arial Black, Arial, Helvetica, sans-serif" font-size="168" font-weight="900" fill="#ffffff" letter-spacing="-3">Technologies</text>
  <text x="1080" y="850" font-family="Arial, Helvetica, sans-serif" font-size="48" font-weight="800" fill="${GOLD}" letter-spacing="8">AI  ·  AUTOMATION  ·  DIGITAL SOLUTIONS</text>
  <line x1="1080" y1="900" x2="3300" y2="900" stroke="${GOLD}" stroke-width="4" opacity="0.55"/>
  <text x="1080" y="1000" font-family="Arial, Helvetica, sans-serif" font-size="52" font-weight="700" fill="${GOLD_PALE}">Custom websites  ·  Manufacturing AI  ·  Voice &amp; RAG agents</text>
  <text x="1080" y="1090" font-family="Arial, Helvetica, sans-serif" font-size="46" font-weight="700" fill="#ffffff">Chennai  ·  India &amp; Australia</text>
  <text x="${W / 2}" y="1520" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="44" font-weight="700" fill="${GOLD_PALE}">17/6 Bharathiyar Street, MGR Nagar, Chennai, Tamil Nadu 600078</text>
  <text x="${W / 2}" y="1610" text-anchor="middle" font-family="Arial Black, Arial, Helvetica, sans-serif" font-size="52" font-weight="900" fill="#ffffff">+91 87785 85263   ·   nexcrafttech.com</text>
</svg>`);

  await sharp({
    create: { width: W, height: H, channels: 3, background: BLACK },
  })
    .composite([
      { input: svg, top: 0, left: 0 },
      { input: await logo(L), top: 360, left: 160 },
    ])
    .jpeg({ quality: 95, chromaSubsampling: "4:4:4" })
    .toFile(`${outDir}/office-front-banner-6x3-print.jpg`);
}

async function vertical() {
  const W = 1800;
  const H = 3600;
  const L = 780;
  const svg = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>${goldDefs()}</defs>
  <rect width="${W}" height="${H}" fill="${BLACK}"/>
  <rect x="40" y="40" width="${W - 80}" height="${H - 80}" fill="none" stroke="url(#gold)" stroke-width="8"/>
  <rect x="64" y="64" width="${W - 128}" height="${H - 128}" fill="none" stroke="${GOLD}" stroke-width="1" opacity="0.3"/>
  <rect x="0" y="0" width="${W}" height="12" fill="url(#gold)"/>
  <rect x="0" y="${H - 12}" width="${W}" height="12" fill="url(#gold)"/>
  <text x="${W / 2}" y="1320" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="92" font-weight="800" fill="#ffffff">NexCraft</text>
  <text x="${W / 2}" y="1420" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="92" font-weight="800" fill="#ffffff">Technologies</text>
  <text x="${W / 2}" y="1540" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="28" font-weight="600" fill="${GOLD}" letter-spacing="6">AI  ·  AUTOMATION  ·  DIGITAL SOLUTIONS</text>
  <line x1="420" y1="1620" x2="1380" y2="1620" stroke="${GOLD}" stroke-width="2" opacity="0.5"/>
  <text x="${W / 2}" y="1760" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="32" fill="${GOLD_PALE}">Websites  ·  Manufacturing AI  ·  Voice agents</text>
  <text x="${W / 2}" y="1840" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="rgba(255,255,255,0.7)">Chennai  ·  India &amp; Australia</text>
  <text x="${W / 2}" y="3120" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="${GOLD_PALE}">17/6 Bharathiyar Street</text>
  <text x="${W / 2}" y="3180" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="${GOLD_PALE}">MGR Nagar, Chennai, Tamil Nadu 600078</text>
  <text x="${W / 2}" y="3280" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="36" font-weight="700" fill="#ffffff">+91 87785 85263</text>
  <text x="${W / 2}" y="3350" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="${GOLD}">nexcrafttech.com</text>
</svg>`);

  await sharp({
    create: { width: W, height: H, channels: 3, background: BLACK },
  })
    .composite([
      { input: svg, top: 0, left: 0 },
      { input: await logo(L), top: 280, left: Math.round((W - L) / 2) },
    ])
    .jpeg({ quality: 95, chromaSubsampling: "4:4:4" })
    .toFile(`${outDir}/office-front-standee-print.jpg`);
}

await landscape();
await vertical();
console.log("office banners ready");
