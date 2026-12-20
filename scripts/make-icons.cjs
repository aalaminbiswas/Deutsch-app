// Renders icons/icon.svg to PNG sizes (run once: node scripts/make-icons.cjs)
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
(async () => {
  const svg = fs.readFileSync(path.join(__dirname, '../icons/icon.svg'), 'utf8');
  const b = await chromium.launch(); const p = await b.newPage();
  for (const [name, size, pad] of [['icon-192.png', 192, 0], ['icon-512.png', 512, 0], ['icon-maskable-512.png', 512, 1]]) {
    await p.setViewportSize({ width: size, height: size });
    const inner = pad ? svg.replace('rx="112"', 'rx="0"') : svg;
    await p.setContent(`<html><body style="margin:0;background:transparent">${inner.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`);
    await p.screenshot({ path: path.join(__dirname, '../icons/' + name), omitBackground: true });
  }
  await b.close();
})();
