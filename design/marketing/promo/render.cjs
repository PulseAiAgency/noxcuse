// node render.cjs <dir>: promo images, Instagram 4:5 and story/TikTok 9:16.
const { chromium } = require('playwright');
const { resolve } = require('node:path');
(async () => {
  const dir = process.argv[2] || '.';
  const b = await chromium.launch();
  for (const [f, h] of [['insta', 1350], ['story', 1920]]) {
    const p = await b.newPage({ viewport: { width: 1080, height: h } });
    await p.goto('file://' + resolve(dir, 'index.html') + `#f=${f}`);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(200);
    await (await p.$('#s')).screenshot({ path: resolve(dir, `noxcuse-promo-${f}.png`) });
  }
  await b.close();
})();
