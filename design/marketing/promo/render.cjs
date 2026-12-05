// node render.cjs <dir> [page] [suffix]: promo images, Instagram 4:5 and story/TikTok 9:16.
const { chromium } = require('playwright');
const { resolve } = require('node:path');
(async () => {
  const dir = process.argv[2] || '.', page = process.argv[3] || 'index.html', suffix = process.argv[4] || '';
  const b = await chromium.launch();
  for (const [f, h] of [['insta', 1350], ['story', 1920]]) {
    const p = await b.newPage({ viewport: { width: 1080, height: h } });
    await p.goto('file://' + resolve(dir, page) + `#f=${f}`);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(200);
    await (await p.$('#s')).screenshot({ path: resolve(dir, `noxcuse-promo${suffix}-${f}.png`) });
  }
  await b.close();
})();
