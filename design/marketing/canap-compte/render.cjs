// node render.cjs <dir>: the Canap' profile pictures (orange and paper).
const { chromium } = require('playwright');
const { resolve } = require('node:path');
(async () => {
  const dir = process.argv[2] || '.';
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1080 } });
  for (const [h, name] of [['', 'canap-avatar-orange.png'], ['#dark', 'canap-avatar-papier.png']]) {
    await p.goto('about:blank');
    await p.goto('file://' + resolve(dir, 'avatar.html') + h);
    await p.waitForTimeout(200);
    await (await p.$('#s')).screenshot({ path: resolve(dir, name) });
  }
  await b.close();
})();
