const path = require("path");
const { chromium } = require("C:\\Users\\acrdd\\.cache\\codex-runtimes\\codex-primary-runtime\\dependencies\\node\\node_modules\\playwright");

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 });
  const logs = [];
  page.on("console", (msg) => logs.push(`${msg.type()}: ${msg.text()}`));
  page.on("pageerror", (err) => logs.push(`pageerror: ${err.message}`));
  const url = process.argv[2] || "http://127.0.0.1:5173/";
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await page.screenshot({ path: path.join(__dirname, "site-check.png"), fullPage: true });
  const text = await page.locator("body").innerText({ timeout: 10000 });
  await browser.close();
  console.log(JSON.stringify({ screenshot: path.join(__dirname, "site-check.png"), logs, textStart: text.slice(0, 500) }, null, 2));
})();
