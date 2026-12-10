import { chromium } from "playwright";

const browser = await chromium.launch({
  executablePath:
    "/opt/pw-browsers/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell",
  args: ["--no-sandbox", "--disable-gpu"],
});
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 2,
});
await page.goto("file:///workspace/.grok/og-card.html", { waitUntil: "load" });
await page.evaluate(async () => {
  await document.fonts.ready;
});
const metrics = await page.evaluate(() => {
  const l2 = document.getElementById("l2").getBoundingClientRect();
  const title = document.getElementById("title").getBoundingClientRect();
  const tag = document.querySelector(".tag").getBoundingClientRect();
  return {
    l2w: Math.round(l2.width),
    titleH: Math.round(title.height),
    titleTop: Math.round(title.top),
    titleBottom: Math.round(title.bottom),
    tagBottom: Math.round(tag.bottom),
    fonts: [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.status}`),
  };
});
console.log(JSON.stringify(metrics, null, 2));
await page.screenshot({ path: "/workspace/.grok/card-raw.png", type: "png" });
await browser.close();
