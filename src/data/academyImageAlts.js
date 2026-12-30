const SCENES = {
  "photo-1517694712202-14dd9538aa97": "Laptop showing source code on a white desk",
  "photo-1552664730-d307ca884978": "Team workshop with sticky notes and laptops",
  "photo-1611974789855-9c2a0a7236a3": "Close-up of a falling candlestick chart",
  "photo-1503387762-592deb58ef4e": "Person marking an architectural floor plan",
  "photo-1452587925148-ce544e77e70d": "Vintage camera on a map with instant photos",
  "photo-1522202176988-66273c2fd55f": "Three people smiling around laptops at a table",
  "photo-1556761175-b413da4baf72": "Colleagues reviewing code at an office desk",
  "photo-1551288049-bebda4e38f71": "Tablet showing user and session analytics charts",
  "photo-1518186285589-2f7649de83e0": "Laptop screen showing stacked line charts",
  "photo-1492144534655-ae79c964c9d7": "White sports car in a dim indoor garage",
  "photo-1556742049-0cfed4f6a45d": "Customer paying with a phone at a shop counter",
  "photo-1563986768609-322da13575f3": "Hands using a laptop and phone with email open",
  "photo-1516321318423-f06f85e504b3": "Two people pointing at charts on a laptop",
  "photo-1512820790803-83ca734da794": "Stack of business and startup books on a table",
  "photo-1489599849927-2ee91cede3ba": "Empty cinema with rows of red seats",
  "photo-1677442136019-21780ecad995": "Large blue AI letters over a circuit pattern",
  "photo-1550751827-4bd374c3f58b": "Close-up of a glowing circuit board",
  "photo-1451187580459-43490279c0fa": "Night view of Earth from space with city lights",
  "photo-1558494949-ef010cbdcc31": "Server racks filled with network cables",
  "photo-1461749280684-dccba630e2f6": "Close-up of HTML and CSS code on a monitor",
  "photo-1432888498266-38ffec3eaf0a": "Overhead desk with wireframes, a phone, and markers",
  "photo-1460925895917-afdab827c52f": "Laptop showing a marketing analytics dashboard",
  "photo-1533750349088-cd871a92f312": "Desk with a marketing strategy note and books",
  "photo-1574629810360-7efbbe195018": "Football and cleats on a green pitch",
  "photo-1553877522-43269d4ea984": "Two people reviewing interface layouts on laptops",
  "photo-1526304640581-d334cdbbf45e": "Scattered United States one-dollar bills",
  "photo-1590283603385-17ffb3a7f29f": "Trading screen with a Bitcoin price chart",
  "photo-1554224155-6726b3ff858f": "Tax forms, a calculator, and a pen on the floor",
  "photo-1454165804606-c3d57bc86b40": "Hands writing notes beside two open laptops",
  "photo-1642790106117-e829e14a795f": "Laptop and phone showing market charts",
  "photo-1554224154-26032ffc0d07": "Tax forms, a calculator phone, and coffee",
  "photo-1554224155-8d04cb21cd6c": "Hand holding a phone calculator over papers",
  "photo-1633356122544-f134324a6cee": "Monitor showing a code editor and React logo",
  "photo-1626785774573-4b799315345d": "Design desk with Adobe app icons on a tablet",
  "photo-1618005182384-a83a8bd57fbe": "Abstract folded waves in blue and purple",
  "photo-1511512578047-dfb367046420": "Arcade hall with lit game cabinets",
  "photo-1485846234645-a62644f84728": "Hands holding a film clapperboard in a desert",
  "photo-1558769132-cb1aea458c5e": "Neutral garments hanging on a clothing rail",
  "photo-1557804506-669a67965ba0": "Presenter at a whiteboard with colleagues nearby",
  "photo-1504711434969-e33886168f5c": "Stack of newspapers showing a business section",
  "photo-1511578314322-379afb476865": "Empty conference hall with round tables",
  "photo-1475721027785-f74eccf877e2": "Close-up of a microphone before a blurred audience",
  "photo-1546410531-bb4caa6b424d": "Yellow pencil-shaped sign reading Love to Learn",
  "photo-1478737270239-2f02b77fc618": "Studio microphone in a recording booth",
  "photo-1551836022-d5d88e9218df": "Two women talking across a laptop at a table",
  "photo-1543286386-713bdd548da4": "Hand-drawn line chart on paper with a ruler",
  "photo-1676299081847-824916de030a": "Phone showing the OpenAI logo on a laptop",
  "photo-1554224154-22dec7ec8818": "Tax forms and a coffee mug on a dark table",
  "photo-1507679799987-c73779587ccf": "Person in a suit adjusting a jacket indoors",
  "pexels-photo-1181675": "Hands typing on a laptop before code monitors",
  "photo-1518432031352-d6fc5c10da5a": "Terminal screen showing package install logs",
  "photo-1555949963-ff9fe0c870eb": "Close-up of highlighted code on a dark editor",
  "photo-1639322537228-f710d846310a": "Glowing cubes linked as a network on a screen",
  "photo-1544197150-b99a580bb7a8": "Network switch ports with Ethernet cables",
  "photo-1573164713714-d95e436ab8d6": "Person using a laptop with a weather dashboard",
  "pexels-photo-1181244": "Person coding on a laptop while holding a phone",
  "photo-1504868584819-f8e8b4b6d7e3": "Laptop on a sofa displaying charts and a map",
  "photo-1542744173-8e7e53415bb0": "Presenter speaking to a team at a conference table",
  "photo-1556761175-5973dc0f32e7": "Speaker presenting to a seated audience",
  "pexels-photo-669610": "Printed KPI charts beside a laptop and notebook",
  "pexels-photo-590022": "Hand pointing a pen at printed bar charts",
  "photo-1531403009284-440f080d1e12": "Hand pinning a wireframe card onto a planning wall",
  "photo-1517245386807-bb43f82c33c4": "Person gesturing in a meeting with a laptop",
  "pexels-photo-3183150": "Overhead view of a team working around laptops",
  "photo-1521737604893-d14cc237f11d": "Colleagues working on laptops around a table",
  "pexels-photo-6801648": "Printed candlestick charts with a magnifying glass",
  "photo-1450101499163-c8848c66ca85": "Person signing a document with a pen",
  "photo-1579621970563-ebec7560ff3e": "Small plant growing from a pile of coins",
  "photo-1526628953301-3e589a6a8b74": "Tablet dashboard with conversion and quality scores",
  "/training/site/project-rag-copilot.jpg": "Hands holding a factory analytics tablet",
  "/training/site/project-demand-dashboard.jpg": "Hands holding a warehouse analytics tablet",
  "/training/site/project-bim-model.jpg": "Close-up of a dimensioned floor-plan drawing",
};

function sceneFor(src) {
  if (!src) return "A photograph used on this academy page";
  for (const [key, scene] of Object.entries(SCENES)) {
    if (src.includes(key)) return scene;
  }
  return "A photograph used on this academy page";
}

const DANGLING = /\s+(and|or|a|an|the|of|in|on|for|with|to|beside|across|from|at|by)$/i;

function tidyScene(scene, maxLen) {
  let text = String(scene || "").replace(/\s+/g, " ").trim();
  if (text.length > maxLen) {
    text = text.slice(0, maxLen).replace(/\s+\S*$/, "").trim();
  }
  text = text.replace(/,+$/, "").trim();
  while (DANGLING.test(text) && text.includes(" ")) {
    text = text.replace(DANGLING, "").replace(/,+$/, "").trim();
  }
  return text;
}

function joinAlt(scene, clause) {
  const cleanClause = String(clause || "").replace(/\.$/, "").replace(/\s+/g, " ").trim();
  const build = (nextScene, nextClause) => `${nextScene}, ${nextClause}.`;
  let full = build(scene, cleanClause);
  if (full.length <= 124) return full;

  let shortScene = tidyScene(scene, Math.max(18, 124 - cleanClause.length - 3));
  full = build(shortScene, cleanClause);
  if (full.length <= 124) return full;

  let shortClause = cleanClause;
  while (build(shortScene, shortClause).length > 124 && shortClause.includes(" ")) {
    shortClause = shortClause.replace(/\s+\S+$/, "").replace(DANGLING, "").trim();
  }
  full = build(shortScene, shortClause);
  if (full.length <= 124) return full;
  return `${full.slice(0, 123).replace(/\s+\S*$/, "")}.`;
}

function projectLabel(title) {
  return String(title || "")
    .trim()
    .replace(/^(A|An)\s+/i, "")
    .replace(/\s+project$/i, "");
}

function fitRepresenting(scene, title, noun) {
  const words = projectLabel(title).split(/\s+/).filter(Boolean);
  const weakEnd = /\s+(and|or|a|an|the|of|in|on|for|with|to|from|combining|connected|including|that|performs|built|connecting|documenting|answering|both|deployed)$/i;
  const clauseCut = /\s+(answering|documenting|connecting|combining|built|that performs)\b.*$/i;
  for (let count = words.length; count >= 1; count -= 1) {
    let label = words.slice(0, count).join(" ").replace(clauseCut, "").replace(/,+$/, "").trim();
    while ((DANGLING.test(label) || weakEnd.test(label) || /,$/.test(label)) && label.includes(" ")) {
      label = label.replace(DANGLING, "").replace(weakEnd, "").replace(/,+$/, "").trim();
    }
    label = label.replace(/,+$/, "").replace(/\s+of your choice$/i, "").trim();
    label = label.replace(/\s+project\s+with\b.*$/i, " project").trim();
    const nounBit = label.toLowerCase().endsWith(noun) ? "" : ` ${noun}`;
    const alt = `${scene}, representing the ${label}${nounBit}.`;
    if (alt.length <= 124 && label) return alt;
  }
  return joinAlt(scene, `representing the ${noun}`);
}

export function academyCourseCardAlt(course) {
  return joinAlt(sceneFor(course.heroImage), `illustrating the ${course.title} course`);
}

export function academyCourseHeroAlt(course) {
  return joinAlt(sceneFor(course.heroImage), `illustrating the ${course.title} course`);
}

export function academyProjectAlt(project) {
  return fitRepresenting(sceneFor(project.image), project.title, "project");
}

export function academySchoolAlt(school) {
  return joinAlt(sceneFor(school.heroImage), `illustrating ${school.fullName}`);
}

export function academyHubProjectAlt(project) {
  return fitRepresenting(sceneFor(project.image), project.title, "capstone");
}
