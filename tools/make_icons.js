// Genera los PNG del icono a partir de tools/fuji-square.svg (node tools/make_icons.js)
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const svg = fs.readFileSync(path.join(__dirname, 'fuji-square.svg'), 'utf8');
  const b = await chromium.launch();
  for (const n of [180, 192, 512]) {
    const p = await b.newPage({ viewport: { width: n, height: n } });
    await p.setContent(`<body style="margin:0">${svg.replace(/width="200" height="200"/, `width="${n}" height="${n}"`)}</body>`);
    await p.screenshot({ path: path.join(__dirname, '..', `fuji-${n}.png`) });
  }
  await b.close();
})();
