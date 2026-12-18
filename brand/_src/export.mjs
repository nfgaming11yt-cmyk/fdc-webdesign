// Export PNG logos, the Open Graph image and the devis PDF from the brand sources.
// Usage (after build_logos.py): node brand/_src/export.mjs
// Needs Playwright with Chromium (preinstalled in the dev container; elsewhere: npx playwright install chromium).
import { createRequire } from "node:module";
import { mkdirSync, readdirSync, readFileSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright"); // require() also finds a global install
const here = dirname(fileURLToPath(import.meta.url));
const brand = join(here, "..");
const root = join(brand, "..");
const logos = join(brand, "logos");
const png = join(logos, "png");
mkdirSync(png, { recursive: true });

// Inline the font: a page built with setContent cannot load file:// URLs.
const font = `data:font/ttf;base64,${readFileSync(join(here, "Figtree.ttf")).toString("base64")}`;
const browser = await chromium.launch();
const page = await browser.newPage();

// 1. PNG logos: 1200 px wide (Ads, social) and 400 px wide (e-mail, documents), transparent
for (const f of readdirSync(logos).filter((f) => f.endsWith(".svg"))) {
  const svg = readFileSync(join(logos, f), "utf8");
  for (const w of [400, 1200]) {
    await page.setViewportSize({ width: w, height: w });
    await page.setContent(`<html><body style="margin:0;background:transparent">${svg.replace("<svg ", `<svg width="${w}" `)}</body></html>`);
    const el = await page.$("svg");
    await el.screenshot({ path: join(png, f.replace(".svg", `-${w}.png`)), omitBackground: true });
  }
}
// The e-mail layout and signature load this one from the live site
copyFileSync(join(png, "fdc-logo-petit-couleur-400.png"), join(root, "public", "brand", "fdc-logo-petit-couleur.png"));

// 2. Open Graph image, 1200 x 630: the home hero in miniature (soft panels)
await page.setViewportSize({ width: 1200, height: 630 });
const logo = readFileSync(join(logos, "fdc-logo-petit-couleur.svg"), "utf8").replace("<svg ", '<svg height="44" ');
await page.setContent(`<html><head><style>
@font-face{font-family:F;src:url(${font});font-weight:300 900}
body{margin:0;width:1200px;height:630px;background:#FAF9F7;font-family:F;display:grid;grid-template-columns:repeat(12,1fr);grid-template-rows:auto 1fr;gap:16px;padding:40px 48px;box-sizing:border-box}
.bar{grid-column:1/span 10;background:#FCE9E6;color:#1D1D1F;border-radius:28px;padding:110px 40px 36px;font-weight:650;font-size:96px;line-height:1;letter-spacing:-.035em}
.col{grid-column:1/span 3;background:#1D1D1F;border-radius:28px}
.blk{grid-column:4/span 4;background:#D2352B;color:#fff;border-radius:28px;font-weight:600;font-size:30px;line-height:1.15;padding:26px;align-self:start}
.txt{grid-column:8/span 5;align-self:end;font-size:24px;color:#1D1D1F;padding-left:12px}
.txt svg{display:block;margin-bottom:14px}
</style></head><body>
<div class="bar">Votre site, notre&nbsp;affaire.</div>
<div class="col"></div><div class="blk">Votre maquette, gratuite, en 72 h.</div>
<div class="txt">${logo}Studio web à Wavre</div>
</body></html>`);
await page.waitForTimeout(300);
await page.screenshot({ path: join(root, "public", "og.png") });

// 3. Devis PDF (with the placeholders visible: it is the model, not a real quote)
await page.goto(pathToFileURL(join(brand, "devis", "devis.html")).href, { waitUntil: "networkidle" });
await page.pdf({ path: join(brand, "devis", "devis-modele.pdf"), format: "A4", printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });

await browser.close();
console.log("ok");
