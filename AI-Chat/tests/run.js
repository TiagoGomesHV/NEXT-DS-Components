// Click every Component checkbox, every breakpoint, and every example, and report JavaScript errors.
// Usage: python3 build.py && node tests/run.js          (needs Playwright with Chromium)
const path = require('path');
const { chromium } = require('playwright');
const PAGE = 'file://' + path.resolve(__dirname, '..', 'dist', 'index.html');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await page.goto(PAGE);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(500);
  let total = 0, failed = 0;
  const check = name => { if (errors.length) { failed++; console.log(name, errors.splice(0)); } };

  // Component tab: every checkbox off and on again
  await page.click('[data-part="1"]');
  const feats = await page.$$eval('input[data-a=featTgl]', els => els.map(e => e.dataset.v));
  for (const f of feats) for (let i = 0; i < 2; i++) {
    total++; await page.click(`input[data-a=featTgl][data-v="${f}"]`); await page.waitForTimeout(150); check('feature ' + f);
  }
  // Breakpoints in the top bar, ending back at the widest
  const bps = await page.$$eval('#bpSeg button', els => els.map(e => e.dataset.v));
  for (const bp of [...bps.slice(1), bps[0]]) {
    total++; await page.click(`#bpSeg [data-v="${bp}"]`); await page.waitForTimeout(300); check('breakpoint ' + bp);
  }
  // Examples: once with the default features, once with every checkbox off
  for (const preset of ['default', 'alloff']) {
    await page.click('[data-part="1"]'); await page.waitForTimeout(200);
    if (preset === 'alloff') for (const f of feats) {
      const box = page.locator(`input[data-a=featTgl][data-v="${f}"]`);
      if (await box.isChecked()) await box.click();
    }
    await page.click('[data-part="2"]'); await page.waitForTimeout(300);
    const ids = await page.$$eval('[data-sc]', els => els.map(e => e.dataset.sc));
    for (const id of ids) {
      total++;
      await page.evaluate(() => { document.querySelector('#modal').innerHTML = ''; });
      await page.click(`[data-sc="${id}"]`);
      await page.waitForTimeout(2300);
      check(`${preset} ${id}`);
    }
  }
  await browser.close();
  console.log(`${total} checkboxes, breakpoints and examples run, ${failed} with errors`);
  process.exit(failed ? 1 : 0);
})();
