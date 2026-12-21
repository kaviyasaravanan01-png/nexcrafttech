import sharp from "sharp";
import { mkdirSync } from "fs";

const coverBase =
  "C:/Users/anand/.cursor/projects/c-Users-anand-OneDrive-Desktop-project-nexcrafttech/assets/nexcraft-cover-base.jpg";
const logoSvg = "public/nct-logo.svg";
const outDir = "public/brand";

mkdirSync(outDir, { recursive: true });

const W = 1584;
const H = 396;
const LOGO = 220;

const logoPng = await sharp(logoSvg, { density: 400 })
  .resize(LOGO, LOGO)
  .png()
  .toBuffer();

const svgOverlay = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e8d5b0"/>
      <stop offset="50%" stop-color="#c9a96e"/>
      <stop offset="100%" stop-color="#b8860b"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="${W}" height="3" fill="url(#gold)"/>
  <rect x="0" y="${H - 64}" width="${W}" height="64" fill="rgba(9,9,11,0.88)"/>
  <rect x="0" y="${H - 64}" width="${W}" height="1" fill="#c9a96e" opacity="0.45"/>
  <text x="48" y="168" font-family="Arial, Helvetica, sans-serif" font-size="42" font-weight="700" fill="#ffffff" letter-spacing="-0.8">NexCraft Technologies</text>
  <text x="48" y="206" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="600" fill="#c9a96e" letter-spacing="3.2">AI  ·  AUTOMATION  ·  DIGITAL SOLUTIONS</text>
  <text x="${W / 2}" y="${H - 28}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="16" fill="#e8d5b0">17/6 Bharathiyar Street, MGR Nagar, Chennai, Tamil Nadu 600078   ·   +91 87785 85263   ·   nexcrafttech.com</text>
</svg>
`);

await sharp(coverBase)
  .resize(W, H, { fit: "cover", position: "centre" })
  .composite([
    { input: svgOverlay, top: 0, left: 0 },
    { input: logoPng, top: 52, left: W - LOGO - 72 },
  ])
  .png({ quality: 95 })
  .toFile(`${outDir}/nexcraft-linkedin-banner.png`);

await sharp(coverBase)
  .resize(1024, 576, { fit: "cover", position: "centre" })
  .composite([
    {
      input: Buffer.from(`
<svg width="1024" height="576" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e8d5b0"/>
      <stop offset="50%" stop-color="#c9a96e"/>
      <stop offset="100%" stop-color="#b8860b"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="1024" height="3" fill="url(#gold)"/>
  <rect x="0" y="512" width="1024" height="64" fill="rgba(9,9,11,0.9)"/>
  <rect x="0" y="512" width="1024" height="1" fill="#c9a96e" opacity="0.45"/>
  <text x="36" y="250" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700" fill="#ffffff">NexCraft Technologies</text>
  <text x="36" y="284" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="600" fill="#c9a96e" letter-spacing="2.4">AI  ·  AUTOMATION  ·  DIGITAL SOLUTIONS</text>
  <text x="512" y="548" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#e8d5b0">17/6 Bharathiyar Street, MGR Nagar, Chennai 600078  ·  +91 87785 85263  ·  nexcrafttech.com</text>
</svg>`),
      top: 0,
      left: 0,
    },
    {
      input: await sharp(logoSvg, { density: 400 }).resize(168, 168).png().toBuffer(),
      top: 48,
      left: 1024 - 168 - 48,
    },
  ])
  .png({ quality: 95 })
  .toFile(`${outDir}/nexcraft-gbp-cover.png`);

await sharp(logoSvg, { density: 500 })
  .resize(800, 800)
  .png()
  .toFile(`${outDir}/nexcraft-profile-logo.png`);

console.log("wrote banners");
