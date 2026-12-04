const { chromium } = require('playwright');
const { resolve } = require('node:path');
const { mkdirSync } = require('node:fs');
(async () => {
  const [dir, out] = process.argv.slice(2);
  const b = await chromium.launch();
  for (const [f, h] of [['tiktok', 1920], ['insta', 1350]]) {
    mkdirSync(`${out}/${f}`, { recursive: true });
    const p = await b.newPage({ viewport: { width: 1080, height: h } });
    for (const n of [1, 2]) {
      await p.goto('about:blank');
      await p.goto('file://' + resolve(dir, 'index.html') + `#f=${f}&n=${n}`);
      await p.evaluate(() => document.fonts.ready);
      await (await p.$('#s')).screenshot({ path: `${out}/${f}/noxcuse-bingo-${f}-${n}.png` });
    }
  }
  await b.close();
})();
