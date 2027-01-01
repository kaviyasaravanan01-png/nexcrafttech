import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const outDir = path.join(root, "public", "brand", "careers");
const logoPath = path.join(root, "public", "brand", "nct-logo-1024.png");
const squareBg = "C:\\Users\\anand\\.cursor\\projects\\c-Users-anand-OneDrive-Desktop-project-nexcrafttech\\assets\\nexcraft-hiring-bg-square.jpg";
const wideBg = "C:\\Users\\anand\\.cursor\\projects\\c-Users-anand-OneDrive-Desktop-project-nexcrafttech\\assets\\nexcraft-hiring-bg-wide.jpg";

fs.mkdirSync(outDir, { recursive: true });

function svg(width, height, body) {
  return Buffer.from(
    `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e8d5b0"/>
          <stop offset="50%" stop-color="#c9a96e"/>
          <stop offset="100%" stop-color="#d4b883"/>
        </linearGradient>
      </defs>
      ${body}
    </svg>`
  );
}

async function logoBadge(size) {
  const circle = Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#000"/>
    </svg>`
  );
  return sharp(logoPath)
    .resize(size, size, { fit: "cover" })
    .composite([{ input: circle, blend: "dest-in" }])
    .png()
    .toBuffer();
}

async function composeSquare({ filename, kicker, title, lines, footer }) {
  const size = 1080;
  const bg = await sharp(squareBg).resize(size, size, { fit: "cover" }).toBuffer();
  const overlay = svg(
    size,
    size,
    `
    <rect width="${size}" height="${size}" fill="rgba(0,0,0,0.42)"/>
    <rect x="48" y="48" width="984" height="984" rx="28" fill="none" stroke="url(#gold)" stroke-width="2" opacity="0.7"/>
    <text x="250" y="128" fill="#e8d5b0" font-family="Segoe UI, Arial" font-size="22" letter-spacing="4" font-weight="700">NEXCRAFT TECHNOLOGIES</text>
    <text x="250" y="162" fill="#c9a96e" font-family="Segoe UI, Arial" font-size="16" letter-spacing="3">REMOTE  ·  FRESHER ONLY</text>
    <text x="72" y="280" fill="url(#gold)" font-family="Georgia, Times New Roman" font-size="28" letter-spacing="6">${kicker}</text>
    <text x="72" y="360" fill="#ffffff" font-family="Georgia, Times New Roman" font-size="62" font-weight="700">${title}</text>
    ${lines
      .map(
        (line, i) =>
          `<text x="72" y="${440 + i * 52}" fill="#e8e8e8" font-family="Segoe UI, Arial" font-size="28">${line}</text>`
      )
      .join("")}
    <rect x="72" y="860" width="420" height="64" rx="12" fill="url(#gold)"/>
    <text x="282" y="902" text-anchor="middle" fill="#09090b" font-family="Segoe UI, Arial" font-size="24" font-weight="700">Apply with your resume</text>
    <text x="72" y="980" fill="#c9a96e" font-family="Segoe UI, Arial" font-size="24">${footer}</text>
    `
  );
  const logo = await logoBadge(148);
  await sharp(bg)
    .composite([
      { input: overlay, top: 0, left: 0 },
      { input: logo, top: 72, left: 72 },
    ])
    .png()
    .toFile(path.join(outDir, filename));
}

async function composeWide() {
  const width = 1200;
  const height = 627;
  const bg = await sharp(wideBg).resize(width, height, { fit: "cover" }).toBuffer();
  const overlay = svg(
    width,
    height,
    `
    <rect width="${width}" height="${height}" fill="rgba(0,0,0,0.38)"/>
    <rect x="0" y="0" width="760" height="${height}" fill="rgba(0,0,0,0.28)"/>
    <text x="196" y="92" fill="#e8d5b0" font-family="Segoe UI, Arial" font-size="18" letter-spacing="3" font-weight="700">NEXCRAFT TECHNOLOGIES</text>
    <text x="196" y="120" fill="#c9a96e" font-family="Segoe UI, Arial" font-size="14" letter-spacing="2">AI  ·  AUTOMATION  ·  DIGITAL SOLUTIONS</text>
    <text x="56" y="210" fill="url(#gold)" font-family="Georgia, Times New Roman" font-size="22" letter-spacing="5">WE ARE HIRING</text>
    <text x="56" y="268" fill="#ffffff" font-family="Georgia, Times New Roman" font-size="42" font-weight="700">Internship openings</text>
    <text x="56" y="322" fill="#f2f2f2" font-family="Segoe UI, Arial" font-size="24">AI Engineer Intern  ·  2 openings</text>
    <text x="56" y="360" fill="#f2f2f2" font-family="Segoe UI, Arial" font-size="24">AI Full Stack Intern  ·  2 openings</text>
    <text x="56" y="414" fill="#d8d8d8" font-family="Segoe UI, Arial" font-size="20">Remote opportunity  ·  Fresher only</text>
    <text x="56" y="448" fill="#d8d8d8" font-family="Segoe UI, Arial" font-size="20">R&amp;D on planned IMS, CRM, and BI products</text>
    <rect x="56" y="500" width="340" height="52" rx="10" fill="url(#gold)"/>
    <text x="226" y="534" text-anchor="middle" fill="#09090b" font-family="Segoe UI, Arial" font-size="20" font-weight="700">nexcrafttech.com/careers</text>
    `
  );
  const logo = await logoBadge(112);
  await sharp(bg)
    .composite([
      { input: overlay, top: 0, left: 0 },
      { input: logo, top: 48, left: 56 },
    ])
    .png()
    .toFile(path.join(outDir, "nexcraft-hiring-linkedin.png"));
}

async function composeFullPost() {
  const width = 1080;
  const height = 1350;
  const bg = await sharp(squareBg).resize(width, height, { fit: "cover" }).toBuffer();
  const overlay = svg(
    width,
    height,
    `
    <rect width="${width}" height="${height}" fill="rgba(0,0,0,0.5)"/>
    <rect x="40" y="40" width="1000" height="1270" rx="28" fill="none" stroke="url(#gold)" stroke-width="2" opacity="0.75"/>
    <text x="230" y="118" fill="#e8d5b0" font-family="Segoe UI, Arial" font-size="22" letter-spacing="4" font-weight="700">NEXCRAFT TECHNOLOGIES</text>
    <text x="230" y="152" fill="#c9a96e" font-family="Segoe UI, Arial" font-size="16" letter-spacing="3">INTERNSHIP  ·  REMOTE  ·  FRESHER ONLY</text>
    <text x="72" y="230" fill="url(#gold)" font-family="Georgia, Times New Roman" font-size="24" letter-spacing="5">WE ARE HIRING</text>
    <text x="72" y="292" fill="#ffffff" font-family="Georgia, Times New Roman" font-size="48" font-weight="700">Internship openings</text>
    <text x="72" y="340" fill="#e8e8e8" font-family="Segoe UI, Arial" font-size="22">R&amp;D on planned IMS, CRM, and Business Intelligence products</text>
    <text x="72" y="372" fill="#e8e8e8" font-family="Segoe UI, Arial" font-size="22">Learn and grow with the NexCraft team</text>

    <rect x="72" y="404" width="936" height="250" rx="18" fill="rgba(201,169,110,0.08)" stroke="rgba(201,169,110,0.35)"/>
    <text x="96" y="448" fill="#e8d5b0" font-family="Segoe UI, Arial" font-size="26" font-weight="700">AI Engineer Intern  ·  2 openings</text>
    <text x="96" y="486" fill="#d8d8d8" font-family="Segoe UI, Arial" font-size="20">Python, LLM APIs, and document retrieval</text>
    <text x="96" y="518" fill="#d8d8d8" font-family="Segoe UI, Arial" font-size="20">Prepare data, build retrieval flows, check model answers</text>
    <text x="96" y="550" fill="#d8d8d8" font-family="Segoe UI, Arial" font-size="20">Fresher with Python, Git, and at least one API or AI project</text>
    <text x="96" y="582" fill="#d8d8d8" font-family="Segoe UI, Arial" font-size="20">Helpful: RAG, embeddings, REST APIs, GitHub or portfolio</text>
    <text x="96" y="622" fill="#c9a96e" font-family="Segoe UI, Arial" font-size="18">Remote  ·  Fresher only</text>

    <rect x="72" y="674" width="936" height="250" rx="18" fill="rgba(201,169,110,0.08)" stroke="rgba(201,169,110,0.35)"/>
    <text x="96" y="718" fill="#e8d5b0" font-family="Segoe UI, Arial" font-size="26" font-weight="700">AI Full Stack Intern  ·  2 openings</text>
    <text x="96" y="756" fill="#d8d8d8" font-family="Segoe UI, Arial" font-size="20">React, Python, JavaScript, Next.js</text>
    <text x="96" y="788" fill="#d8d8d8" font-family="Segoe UI, Arial" font-size="20">Build screens, APIs, and AI-connected product flows</text>
    <text x="96" y="820" fill="#d8d8d8" font-family="Segoe UI, Arial" font-size="20">Fresher with JavaScript, React, basic Python, HTML, CSS, Git</text>
    <text x="96" y="852" fill="#d8d8d8" font-family="Segoe UI, Arial" font-size="20">Helpful: Next.js, REST APIs, SQL, LLM API integration</text>
    <text x="96" y="892" fill="#c9a96e" font-family="Segoe UI, Arial" font-size="18">Remote  ·  Fresher only</text>

    <text x="72" y="968" fill="#ffffff" font-family="Segoe UI, Arial" font-size="22" font-weight="700">How to apply</text>
    <text x="72" y="1004" fill="#d8d8d8" font-family="Segoe UI, Arial" font-size="20">Share your resume through the careers form. Add GitHub or a portfolio if you have one.</text>
    <text x="72" y="1036" fill="#d8d8d8" font-family="Segoe UI, Arial" font-size="20">We review applications and reply if there is a fit.</text>

    <rect x="72" y="1080" width="420" height="64" rx="12" fill="url(#gold)"/>
    <text x="282" y="1122" text-anchor="middle" fill="#09090b" font-family="Segoe UI, Arial" font-size="24" font-weight="700">Apply with your resume</text>
    <text x="72" y="1190" fill="#c9a96e" font-family="Segoe UI, Arial" font-size="24">nexcrafttech.com/careers</text>
    <text x="72" y="1230" fill="#b8b8b8" font-family="Segoe UI, Arial" font-size="18">NexCraft Technologies  ·  Chennai</text>
    `
  );
  const logo = await logoBadge(132);
  await sharp(bg)
    .composite([
      { input: overlay, top: 0, left: 0 },
      { input: logo, top: 64, left: 72 },
    ])
    .png()
    .toFile(path.join(outDir, "nexcraft-hiring-full-post.png"));
}

await composeSquare({
  filename: "nexcraft-hiring-openings.png",
  kicker: "WE ARE HIRING",
  title: "Internship openings",
  lines: [
    "AI Engineer Intern  ·  2 openings",
    "AI Full Stack Intern  ·  2 openings",
    "React, Python, JavaScript, Next.js",
    "Remote opportunity  ·  Fresher only",
    "IMS  ·  CRM  ·  Business Intelligence",
  ],
  footer: "nexcrafttech.com/careers",
});

await composeSquare({
  filename: "nexcraft-ai-engineer-intern.png",
  kicker: "2 OPENINGS",
  title: "AI Engineer Intern",
  lines: [
    "Python, LLM APIs, and document retrieval",
    "R&amp;D on planned IMS, CRM, and BI products",
    "Learn with engineers and grow through review",
    "Remote opportunity  ·  Fresher only",
    "Share your resume on the careers form",
  ],
  footer: "nexcrafttech.com/careers",
});

await composeSquare({
  filename: "nexcraft-ai-fullstack-intern.png",
  kicker: "2 OPENINGS",
  title: "AI Full Stack Intern",
  lines: [
    "React, Python, JavaScript, Next.js",
    "R&amp;D on planned IMS, CRM, and BI products",
    "Build screens, APIs, and AI-connected flows",
    "Remote opportunity  ·  Fresher only",
    "Share your resume on the careers form",
  ],
  footer: "nexcrafttech.com/careers",
});

await composeWide();
await composeFullPost();
console.log("Wrote hiring posts to", outDir);
