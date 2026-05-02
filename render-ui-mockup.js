const path = require("path");
const { chromium } = require("C:\\Users\\acrdd\\.cache\\codex-runtimes\\codex-primary-runtime\\dependencies\\node\\node_modules\\playwright");

(async () => {
  const cwd = __dirname;
  const htmlPath = path.join(cwd, "lp-ui-mockup.html");
  const outputPath = path.join(cwd, "lp-ui-mockup.png");
  const browser = await chromium.launch({
    headless: true,
    executablePath: "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1800 }, deviceScaleFactor: 1 });
  await page.goto(`file://${htmlPath.replace(/\\/g, "/")}`, { waitUntil: "networkidle" });
  await page.screenshot({ path: outputPath, fullPage: true });
  await browser.close();
  console.log(outputPath);
})();
