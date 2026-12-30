import fs from "node:fs";
const P = { midnight: "#14213d", cobalt: "#2f55e7", cobaltDeep: "#234dd4", cobaltInk: "#0d32aa", sky: "#a3e1ff", mint: "#55b588", mintSoft: "#dcf4e9", sun: "#f9c737", sunSoft: "#fdeec1", tangerine: "#ffa064", coral: "#f16b5b", paper: "#faf8f4", white: "#ffffff", ice: "#edf1fc", slate: "#4a5568" };
const W = 1600, H = 1200;

// Simple figure: head circle and rounded shoulders. seated=true shortens the body.
function person(x, y, s, body, seated = false, arm = null) {
  const bodyBottom = seated ? y + 170 * s : y + 270 * s;
  const shoulderY = y + 62 * s;
  const half = 72 * s;
  let out = `<circle cx="${x}" cy="${y}" r="${40 * s}" fill="${body}"/>`;
  out += `<path d="M ${x - half} ${bodyBottom} L ${x - half} ${shoulderY + 40 * s} Q ${x - half} ${shoulderY} ${x} ${shoulderY} Q ${x + half} ${shoulderY} ${x + half} ${shoulderY + 40 * s} L ${x + half} ${bodyBottom} Z" fill="${body}"/>`;
  if (arm === "right") out += `<line x1="${x + half - 10 * s}" y1="${shoulderY + 30 * s}" x2="${x + half + 30 * s}" y2="${y - 120 * s}" stroke="${body}" stroke-width="${26 * s}" stroke-linecap="round"/>`;
  if (arm === "left") out += `<line x1="${x - half + 10 * s}" y1="${shoulderY + 30 * s}" x2="${x - half - 30 * s}" y2="${y - 120 * s}" stroke="${body}" stroke-width="${26 * s}" stroke-linecap="round"/>`;
  return out;
}
const rect = (x, y, w, h, fill, rx = 0, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const circle = (x, y, r, fill, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const beam = (x1, x2, x3, fill, op) => `<path d="M ${x1} 0 L ${x2} 700 L ${x3} 700 Z" fill="${fill}" opacity="${op}"/>`;
function qr(x, y, cells, size, fill, seed) {
  let out = "";
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const step = size / cells;
  for (let i = 0; i < cells; i++) for (let j = 0; j < cells; j++) {
    const corner = (i < 3 && j < 3) || (i >= cells - 3 && j < 3) || (i < 3 && j >= cells - 3);
    if (corner || rnd() > 0.55) out += rect(x + i * step, y + j * step, step * 0.9, step * 0.9, fill, 1);
  }
  return out;
}
function svg(body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${body}</svg>`;
}

const scenes = {};

scenes.agm = svg(
  rect(0, 0, W, H, P.paper) +
  beam(560, 380, 700, P.sky, 0.55) + beam(1040, 900, 1220, P.sky, 0.55) +
  rect(180, 90, 1240, 330, P.cobaltDeep, 28) +
  [[470, 250, P.sun], [580, 200, P.sky], [690, 230, P.mint], [800, 170, P.tangerine], [910, 240, P.white], [1020, 140, P.coral]].map(([x, h, c]) => rect(x, 380 - h, 74, h, c, 6)).join("") +
  rect(240, 440, 1120, 90, P.midnight, 12) +
  rect(740, 330, 120, 110, P.white, 10) +
  person(1260, 420, 0.8, P.cobalt, false, "right") +
  person(340, 700, 0.9, P.midnight, true) + person(560, 700, 0.9, P.cobalt, true, "right") + person(780, 700, 0.9, P.midnight, true) +
  person(1000, 700, 0.9, P.tangerine, true, "right") + person(1220, 700, 0.9, P.midnight, true) +
  person(230, 900, 1.0, P.cobaltDeep, true) + person(470, 900, 1.0, P.mint, true) + person(710, 900, 1.0, P.midnight, true, "right") +
  person(950, 900, 1.0, P.coral, true) + person(1190, 900, 1.0, P.cobaltDeep, true, "right") + person(1400, 900, 0.95, P.midnight, true) +
  rect(0, 1080, W, 120, P.ice)
);

scenes.conference = svg(
  rect(0, 0, W, H, P.midnight) +
  beam(520, 300, 740, P.sky, 0.16) + beam(1080, 860, 1300, P.sky, 0.16) +
  rect(330, 110, 940, 420, P.cobalt, 24) +
  [[420, 190, P.sun], [520, 280, P.sky], [620, 230, P.mint], [720, 320, P.white], [820, 260, P.tangerine], [920, 200, P.coral], [1020, 290, P.sun]].map(([x, h, c]) => rect(x, 500 - h, 58, h, c, 5)).join("") +
  rect(250, 520, 1100, 60, P.cobaltDeep, 8) +
  person(800, 380, 0.92, P.white, false, "left") +
  person(180, 880, 0.95, P.cobaltDeep, true) + person(400, 880, 0.95, P.cobalt, true, "right") + person(620, 880, 0.95, P.sky, true) +
  person(840, 880, 0.95, P.cobaltDeep, true, "right") + person(1060, 880, 0.95, P.cobalt, true) + person(1280, 880, 0.95, P.sky, true, "right") +
  person(290, 1080, 1.1, P.cobaltInk, true) + person(640, 1080, 1.1, P.cobalt, true, "right") + person(980, 1080, 1.1, P.cobaltInk, true) + person(1330, 1080, 1.1, P.cobalt, true)
);

scenes.corporate = svg(
  rect(0, 0, W, H, P.sunSoft) +
  [[220, 160, P.coral], [1380, 180, P.mint], [300, 1020, P.cobalt], [1300, 1000, P.coral], [780, 110, P.mint], [1120, 380, P.cobalt], [480, 520, P.coral], [1200, 620, P.mint]].map(([x, y, c]) => circle(x, y, 22, c)).join("") +
  circle(800, 680, 330, P.white, `stroke="${P.midnight}" stroke-width="14"`) +
  rect(700, 600, 200, 130, P.midnight, 10) + rect(716, 616, 168, 98, P.cobalt, 6) +
  person(800, 180, 0.95, P.cobaltDeep, true) +
  person(470, 360, 0.95, P.tangerine, true, "right") +
  person(1130, 360, 0.95, P.mint, true, "left") +
  person(440, 1000, 0.95, P.midnight, true) +
  person(1160, 1000, 0.95, P.coral, true, "right") +
  person(800, 1080, 0.95, P.cobaltDeep, true)
);

scenes.fundraising = svg(
  rect(0, 0, W, H, P.ice) +
  rect(180, 160, 520, 880, P.white, 40, `stroke="${P.line ?? "#dde3f2"}" stroke-width="4"`) +
  rect(220, 760, 440, 230, P.sky, 20) + rect(220, 860, 440, 130, P.sun, 0) +
  [0, 1, 2, 3, 4].map((i) => circle(300 + i * 80, 690 - (i % 2) * 40, 40, P.sun, `stroke="${P.midnight}" stroke-width="6"`)).join("") +
  rect(860, 260, 560, 150, P.white, 20, `stroke="${P.midnight}" stroke-width="5"`) +
  rect(900, 300, 280, 22, P.sky, 11) + rect(900, 345, 420, 22, P.cobalt, 11) +
  rect(860, 470, 560, 150, P.white, 20, `stroke="${P.midnight}" stroke-width="5"`) +
  rect(900, 510, 360, 22, P.sun, 11) + rect(900, 555, 180, 22, P.coral, 11) +
  person(960, 860, 1.0, P.cobaltDeep, true, "right") + person(1260, 860, 1.0, P.midnight, true) +
  rect(820, 760, 560, 60, P.midnight, 10)
);

scenes.registration = svg(
  rect(0, 0, W, H, P.ice) +
  rect(0, 880, W, 320, P.sky, 0) +
  rect(420, 300, 720, 470, P.midnight, 20) + rect(450, 330, 660, 410, P.white, 10) +
  qr(780, 400, 9, 220, P.midnight, 42) +
  rect(330, 760, 940, 130, P.white, 18, `stroke="${P.midnight}" stroke-width="5"`) +
  rect(330, 890, 940, 210, P.cobaltDeep, 0) +
  person(230, 690, 1.05, P.cobalt, false, "right") +
  rect(180, 780, 130, 180, P.sun, 10) +
  person(1380, 690, 1.05, P.midnight, false, "left") +
  rect(0, 1070, W, 130, P.sky)
);

scenes.tickets = svg(
  rect(0, 0, W, H, P.mintSoft) +
  [[220, 240, -8, P.cobalt], [620, 180, 4, P.sun], [1020, 260, -4, P.coral]].map(([x, y, r, c]) => `<g transform="rotate(${r} ${x + 260} ${y + 150})">${rect(x, y, 520, 300, c, 26)}${circle(x, y + 150, 26, P.mintSoft)}${circle(x + 520, y + 150, 26, P.mintSoft)}${rect(x + 360, y + 24, 2, 252, P.white)}${qr(x + 40, y + 50, 7, 180, P.white, 7 + x)}</g>`).join("") +
  rect(480, 560, 620, 1000, P.midnight, 60) + rect(520, 620, 540, 860, P.white, 36) +
  qr(580, 700, 10, 440, P.midnight, 91) +
  rect(580, 1180, 440, 0, P.white) +
  circle(800, 1010, 46, P.sun) +
  rect(1160, 720, 300, 260, P.white, 22, `stroke="${P.midnight}" stroke-width="5"`) +
  [0, 1, 2].map((i) => rect(1190, 760 + i * 70, 240, 22, i === 1 ? P.sun : P.cobalt, 11)).join("")
);

scenes.auction = svg(
  rect(0, 0, W, H, P.midnight) +
  beam(900, 1200, 1400, P.sky, 0.12) +
  `<g transform="rotate(-24 620 420)">${rect(360, 300, 420, 130, P.sun, 22)}${rect(585, 420, 70, 360, P.white, 30)}</g>` +
  rect(160, 880, 720, 110, P.white, 14) + rect(120, 990, 800, 40, P.sun, 10) +
  rect(1000, 640, 420, 260, P.white, 18) + rect(1050, 690, 120, 90, P.sky, 10) + rect(1190, 700, 170, 16, P.midnight, 8) + rect(1190, 740, 130, 16, P.slate, 8) +
  rect(1040, 430, 420, 260, P.paper, 18) + rect(1090, 480, 120, 90, P.mint, 10) + rect(1230, 490, 170, 16, P.midnight, 8) + rect(1230, 530, 130, 16, P.slate, 8) +
  rect(1080, 220, 420, 260, P.coral, 18) + rect(1130, 270, 120, 90, P.white, 10) + rect(1270, 280, 170, 16, P.white, 8) + rect(1270, 320, 130, 16, P.white, 8)
);

scenes.hybrid = svg(
  rect(0, 0, W, H, P.cobalt) +
  rect(120, 120, 620, 420, P.midnight, 24) + rect(150, 150, 560, 320, P.cobaltDeep, 14) +
  [[190, 180, P.sky], [400, 180, P.sun], [610, 180, P.mint]].map(([x, y, c]) => rect(x, 190, 180, 180, c, 16)).join("") +
  person(280, 280, 0.42, P.midnight) + person(490, 280, 0.42, P.midnight, false, "right") + person(700, 280, 0.42, P.midnight) +
  rect(820, 200, 620, 360, P.white, 22) + rect(860, 240, 540, 280, P.sky, 14) +
  rect(960, 580, 260, 80, P.midnight, 0) + rect(880, 640, 420, 30, P.midnight, 14) +
  [[190, 760], [520, 790], [860, 770], [1190, 800]].map(([x, y]) => rect(x, y, 230, 340, P.white, 36, `stroke="${P.midnight}" stroke-width="6"`) + rect(x + 22, y + 40, 186, 220, P.sky, 14) + circle(x + 115, y + 110, 40, P.midnight)).join("") +
  rect(0, 1120, W, 80, P.midnight)
);

scenes.engagement = svg(
  rect(0, 0, W, H, P.sunSoft) +
  rect(200, 180, 640, 760, P.white, 44, `stroke="${P.midnight}" stroke-width="6"`) +
  rect(260, 280, 520, 380, P.ice, 16) +
  [[300, 560, 90, P.cobalt], [450, 430, 90, P.mint], [600, 500, 90, P.coral]].map(([x, y, w, c]) => rect(x, y, w, 660 - y, c, 8)).join("") +
  rect(280, 720, 480, 26, P.midnight, 13) + rect(280, 780, 340, 26, P.slate, 13) +
  rect(900, 240, 460, 180, P.midnight, 40) + `<path d="M 1010 420 L 1040 480 L 1080 420 Z" fill="${P.midnight}"/>` +
  rect(940, 280, 280, 24, P.sun, 12) + rect(940, 330, 380, 24, P.white, 12) +
  rect(1000, 520, 420, 200, P.white, 40, `stroke="${P.midnight}" stroke-width="6"`) + `<path d="M 1070 720 L 1040 780 L 1120 720 Z" fill="${P.white}"/>` +
  rect(1050, 570, 300, 24, P.coral, 12) + rect(1050, 620, 220, 24, P.midnight, 12) +
  rect(780, 900, 560, 170, P.cobalt, 36) + rect(830, 940, 380, 24, P.white, 12) + rect(830, 990, 260, 24, P.sky, 12)
);

fs.mkdirSync("/tmp/revamp/illus/svg", { recursive: true });
for (const [name, body] of Object.entries(scenes)) fs.writeFileSync(`/tmp/revamp/illus/svg/${name}.svg`, body);
console.log(Object.keys(scenes).join(" "));
