import { createRequire } from "node:module";
import fs from "node:fs";
const require = createRequire("/tmp/pw/package.json");
const { chromium } = require("playwright-core");
const [,, srcDir, outDir] = process.argv;
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ executablePath: "/home/outis/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome", args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1600, height: 1200 }, deviceScaleFactor: 1 });
for (const f of fs.readdirSync(srcDir).filter((x) => x.endsWith(".svg"))) {
  const name = f.replace(".svg", "");
  const svg = fs.readFileSync(`${srcDir}/${f}`, "utf8");
  await page.setContent(`<!doctype html><html><body style="margin:0;background:#fff">${svg}</body></html>`);
  await page.setViewportSize({ width: 1600, height: 1200 });
  await page.screenshot({ path: `${outDir}/${name}.jpg`, type: "jpeg", quality: 90, clip: { x: 0, y: 0, width: 1600, height: 1200 } });
  console.log("rendered", name);
}
await browser.close();
