const SCENES = {
  "photo-1517694712202-14dd9538aa97": "Laptop on a white desk showing source code beside a plant and yellow mug",
  "photo-1552664730-d307ca884978": "Team workshop with sticky notes on a whiteboard and laptops on the table",
  "photo-1611974789855-9c2a0a7236a3": "Close-up of a falling candlestick chart with moving-average lines",
  "photo-1503387762-592deb58ef4e": "Person marking an architectural floor plan on a wooden desk",
  "photo-1452587925148-ce544e77e70d": "Vintage Zenit camera on a world map with three instant photographs",
  "photo-1522202176988-66273c2fd55f": "Three people smiling around laptops at a wooden cafe table",
  "photo-1556761175-b413da4baf72": "Colleagues reviewing code together at a desk in an open office",
  "photo-1551288049-bebda4e38f71": "Tablet dashboard with user, bounce-rate, and session charts",
  "photo-1518186285589-2f7649de83e0": "Laptop screen showing stacked line charts on a dark grid",
  "photo-1492144534655-ae79c964c9d7": "White sports car with headlights on in a dim indoor garage",
  "photo-1556742049-0cfed4f6a45d": "Customer paying with a phone at a shop counter",
  "photo-1563986768609-322da13575f3": "Hands using a laptop and phone with an email inbox open",
  "photo-1516321318423-f06f85e504b3": "Two people pointing at charts on a laptop screen",
  "photo-1512820790803-83ca734da794": "Stack of business and startup books on a wooden table",
  "photo-1489599849927-2ee91cede3ba": "Empty cinema with rows of red seats facing a dark screen",
  "photo-1677442136019-21780ecad995": "Large blue AI letters over a circuit-board pattern",
  "photo-1550751827-4bd374c3f58b": "Close-up of a glowing circuit board with fine traces",
  "photo-1451187580459-43490279c0fa": "Night view of Earth from space with city lights across continents",
  "photo-1558494949-ef010cbdcc31": "Server racks filled with yellow and green network cables",
  "photo-1461749280684-dccba630e2f6": "Close-up of colourful HTML and CSS code on a monitor",
  "photo-1432888498266-38ffec3eaf0a": "Overhead desk with wireframes, a phone, markers, and a monitor",
  "photo-1460925895917-afdab827c52f": "Laptop on a glass table showing a marketing analytics dashboard",
  "photo-1533750349088-cd871a92f312": "Desk with a Marketing Strategy note, books, plant, and markers",
  "photo-1574629810360-7efbbe195018": "Football and a player's cleats on a green pitch",
  "photo-1553877522-43269d4ea984": "Two people reviewing interface layouts on laptops in a bright room",
  "photo-1526304640581-d334cdbbf45e": "Scattered United States one-dollar bills",
  "photo-1590283603385-17ffb3a7f29f": "Trading screen with Bitcoin price chart and buy or sell buttons",
  "photo-1554224155-6726b3ff858f": "Tax forms, calculator, and pen spread on a light wooden floor",
  "photo-1454165804606-c3d57bc86b40": "Hands writing notes beside two open laptops on a desk",
  "photo-1642790106117-e829e14a795f": "Laptop and phone showing market charts beside a smartwatch",
  "photo-1554224154-26032ffc0d07": "Tax withholding forms, calculator phone, coffee, and sticky notes",
  "photo-1554224155-8d04cb21cd6c": "Hand holding a phone calculator over papers and a sticky note",
  "photo-1633356122544-f134324a6cee": "Monitor showing a code editor beside a React logo",
  "photo-1626785774573-4b799315345d": "Design desk with Adobe app icons on a tablet and a desktop monitor",
  "photo-1618005182384-a83a8bd57fbe": "Abstract folded waves in blue, purple, and orange",
  "photo-1511512578047-dfb367046420": "Arcade hall with lit game cabinets and stools",
  "photo-1485846234645-a62644f84728": "Hands holding a film clapperboard in a desert landscape",
  "photo-1558769132-cb1aea458c5e": "Neutral garments hanging on a clothing rail beside dried grass",
  "photo-1557804506-669a67965ba0": "Presenter at a whiteboard talking to colleagues on blue sofas",
  "photo-1504711434969-e33886168f5c": "Stack of newspapers with a World Business section visible",
  "photo-1511578314322-379afb476865": "Empty conference hall with round tables and projection screens",
  "photo-1475721027785-f74eccf877e2": "Close-up of a microphone in front of a blurred audience",
  "photo-1546410531-bb4caa6b424d": "Yellow pencil-shaped sign reading Love to Learn on a wall",
  "photo-1478737270239-2f02b77fc618": "Studio microphone in a shock mount inside a recording booth",
  "photo-1551836022-d5d88e9218df": "Two women talking across a laptop at a wooden meeting table",
  "photo-1543286386-713bdd548da4": "Hand-drawn line chart on paper with a ruler and pens",
  "photo-1676299081847-824916de030a": "Phone showing the OpenAI logo resting on a laptop keyboard",
  "photo-1554224154-22dec7ec8818": "Tax withholding forms and a coffee mug on a dark table",
  "photo-1507679799987-c73779587ccf": "Person in a suit adjusting a jacket in an office lobby",
  "pexels-photo-1181675": "Hands typing on a laptop in front of three code monitors",
  "photo-1518432031352-d6fc5c10da5a": "Terminal screen showing package install logs and a progress bar",
  "photo-1555949963-ff9fe0c870eb": "Close-up of syntax-highlighted code on a dark editor",
  "photo-1639322537228-f710d846310a": "Glowing 3D cubes linked as a network on a dark screen",
  "photo-1544197150-b99a580bb7a8": "Network switch ports with blue and white Ethernet cables plugged in",
  "photo-1573164713714-d95e436ab8d6": "Person using a laptop that shows a weather dashboard",
  "pexels-photo-1181244": "Person coding on a laptop while holding a phone at a cafe table",
  "photo-1504868584819-f8e8b4b6d7e3": "Laptop on a sofa displaying charts, a map, and a donut graph",
  "photo-1542744173-8e7e53415bb0": "Presenter speaking to a team seated around a conference table",
  "photo-1556761175-5973dc0f32e7": "Speaker presenting to a seated audience in a brick-walled room",
  "pexels-photo-669610": "Printed KPI charts beside a laptop and an open notebook",
  "pexels-photo-590022": "Hand pointing a pen at printed bar and line charts",
  "photo-1531403009284-440f080d1e12": "Hand pinning a wireframe card onto a planning wall",
  "photo-1517245386807-bb43f82c33c4": "Person gesturing during a meeting with a laptop and notebook",
  "pexels-photo-3183150": "Overhead view of a team working around laptops on a wooden table",
  "photo-1521737604893-d14cc237f11d": "Colleagues working on laptops around a table in a brick office",
  "pexels-photo-6801648": "Printed candlestick charts with a magnifying glass and glasses",
  "photo-1450101499163-c8848c66ca85": "Person signing a document with a pen on a desk",
  "photo-1579621970563-ebec7560ff3e": "Small plant growing from a pile of coins",
  "photo-1526628953301-3e589a6a8b74": "Tablet dashboard with conversion, CTR, and quality-score tiles",
  "/training/site/project-rag-copilot.jpg": "Hands holding a factory analytics tablet in front of robotic arms",
  "/training/site/project-demand-dashboard.jpg": "Hands holding a warehouse analytics tablet in front of stocked shelves",
  "/training/site/project-bim-model.jpg": "Close-up of a dimensioned architectural floor-plan drawing",
};

function sceneFor(src) {
  if (!src) return "A photograph used on this academy page";
  for (const [key, scene] of Object.entries(SCENES)) {
    if (src.includes(key)) return scene;
  }
  return "A photograph used on this academy page";
}

function clip(text) {
  const clean = String(text).replace(/\s+/g, " ").trim();
  if (clean.length <= 124) return clean;
  return `${clean.slice(0, 121).replace(/\s+\S*$/, "")}.`;
}

function withContext(scene, suffix) {
  const full = `${scene} ${suffix}`.replace(/\s+/g, " ").trim();
  if (full.length <= 124) return full;
  const room = Math.max(24, 124 - suffix.length - 1);
  const shortScene = scene.slice(0, room).replace(/\s+\S*$/, "");
  return `${shortScene} ${suffix}`.replace(/\s+/g, " ").trim();
}

function shorten(text, max) {
  const clean = String(text || "").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

export function academyCourseCardAlt(course) {
  return withContext(sceneFor(course.heroImage), `for the ${course.title} course.`);
}

export function academyCourseHeroAlt(course) {
  return withContext(sceneFor(course.heroImage), `on the ${course.title} course page.`);
}

export function academyProjectAlt(project) {
  return withContext(sceneFor(project.image), `Used for the ${shorten(project.title, 42)} project.`);
}

export function academySchoolAlt(school) {
  return withContext(sceneFor(school.heroImage), `for ${school.fullName}.`);
}

export function academyHubProjectAlt(project) {
  return withContext(sceneFor(project.image), `for the ${project.title} capstone.`);
}
