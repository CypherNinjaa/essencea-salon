/* Screenshot helper: viewport-accurate captures at several scroll stops. */
/* eslint-disable @typescript-eslint/no-require-imports */
const puppeteer = require("puppeteer-core");

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: "new",
    args: ["--disable-gpu", "--hide-scrollbars"],
  });
  const page = await browser.newPage();

  const stops = process.argv[2] === "mobile"
    ? { width: 390, height: 844, prefix: "m" }
    : { width: 1440, height: 900, prefix: "d" };

  await page.setViewport({ width: stops.width, height: stops.height });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle0", timeout: 60000 });

  // Trigger all reveal animations by scrolling through the page first.
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let y = 0;
      const step = () => {
        y += 600;
        window.scrollTo(0, y);
        if (y < document.body.scrollHeight) setTimeout(step, 60);
        else resolve();
      };
      step();
    });
  });
  await new Promise((r) => setTimeout(r, 800));

  const total = await page.evaluate(() => document.body.scrollHeight);
  console.log("page height:", total);

  const n = Math.ceil(total / stops.height);
  for (let i = 0; i < n; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), i * stops.height);
    await new Promise((r) => setTimeout(r, 450));
    await page.screenshot({ path: `.preview/${stops.prefix}-scroll${i}.png` });
  }
  console.log("captured", n, "stops");
  await browser.close();
})();
