// Prints /meni-pdf into the files in public/. Run with `npm run pdf:meni` after every change to
// lib/menu.ts or the print layout, then commit the files: Vercel has no browser to do it.
import { spawn } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { PDFDocument } from 'pdf-lib';

let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)('playwright'));
} catch {
  console.error('Playwright nije instaliran. Pokreni: npm i --no-save playwright && npx playwright install chromium');
  process.exit(1);
}

const PORT = 4317;
const URL_ = `http://127.0.0.1:${PORT}/meni-pdf`;
const MM = 72 / 25.4;
const FILES = [
  ['atrium-meni.pdf', 'me'], ['atrium-menu-en.pdf', 'en'],
  ['atrium-meni-svijetla.pdf', 'me', 'light'], ['atrium-menu-en-light.pdf', 'en', 'light'],
  ['atrium-meni-stamparija.pdf', 'me', 'press'], ['atrium-menu-en-press.pdf', 'en', 'press'],
];

// The site's variable font ends up in a PDF as Type 3 glyphs, which print shops reject.
// These are the same letters as separate weights, which embed as TrueType.
const FONT_DIR = 'node_modules/@fontsource/plus-jakarta-sans';
const sans = (await Promise.all([400, 500, 600].flatMap((w) => ['latin-ext', 'latin'].map(async (set) => {
  const css = await readFile(`${FONT_DIR}/${set}-${w}.css`, 'utf8');
  const data = await readFile(`${FONT_DIR}/files/plus-jakarta-sans-${set}-${w}-normal.woff2`, 'base64');
  return `@font-face{font-family:"Atrium Sans";font-weight:${w};unicode-range:${css.match(/unicode-range:\s*([^;}]+)/)[1]};src:url(data:font/woff2;base64,${data}) format("woff2")}`;
})))).join('\n');

const server = spawn('node_modules/.bin/next', ['start', '-p', String(PORT)], { stdio: 'inherit', env: { ...process.env, SITE_PASSWORD: 'off' } });
const browser = await chromium.launch();
try {
  for (let n = 0; ; n++) {
    if (await fetch(URL_).then((r) => r.ok, () => false)) break;
    if (n > 60) throw new Error('Server se nije pokrenuo. Da li je urađen npm run build?');
    await new Promise((r) => setTimeout(r, 500));
  }

  await Promise.all(FILES.map(async ([file, lang, kind]) => {
    const context = await browser.newContext({ viewport: { width: 1200, height: 1000 } });
    const page = await context.newPage();
    await page.addInitScript((l) => localStorage.setItem('atrium-lang', l), lang);
    await page.goto(URL_, { waitUntil: 'load' });
    await page.addStyleTag({ content: `${sans}.pm{--font-jakarta:"Atrium Sans"!important}` });
    if (kind === 'light') await page.check('#pm-light');
    if (kind === 'press') await page.addStyleTag({ content: '.pm{--bleed:3mm!important}@page{size:216mm 303mm;margin:0}' });
    await page.emulateMedia({ media: 'print' });
    await page.evaluate(() => document.fonts.ready);

    // Nothing may be cut off: every page's content has to end above its footer and inside its columns.
    const { bad, pages, free } = await page.evaluate(() => {
      const bad = [];
      const free = [];
      const sheets = [...document.querySelectorAll('.pm-page')];
      sheets.forEach((sheet, n) => {
        const foot = sheet.querySelector('.pm-foot')?.getBoundingClientRect().top ?? sheet.getBoundingClientRect().bottom;
        const edge = sheet.getBoundingClientRect();
        const dishes = [...sheet.querySelectorAll('.pm-dish')].map((d) => d.getBoundingClientRect().bottom);
        if (dishes.length) free.push(Math.round((foot - Math.max(...dishes)) / 3.78));
        if (dishes.some((b) => b > foot - 6)) bad.push(`strana ${n + 1}: tekst ulazi u dno`);
        for (const el of sheet.querySelectorAll('.pm-line, .pm-desc, .pm-facts p, h2')) {
          const box = el.getBoundingClientRect();
          if (el.scrollWidth > el.clientWidth + 1 || box.right > edge.right - 40) bad.push(`strana ${n + 1}: ${el.textContent}`);
        }
      });
      return { bad, pages: sheets.length, free };
    });
    if (bad.length) throw new Error(`${file}\n${bad.join('\n')}`);

    const doc = await PDFDocument.load(await page.pdf({ printBackground: true, preferCSSPageSize: true }));
    if (doc.getPageCount() !== pages) throw new Error(`${file}: ${doc.getPageCount()} strana umjesto ${pages}`);
    doc.setTitle(lang === 'en' ? 'Atrium Gastro Bar, menu' : 'Atrium Gastro Bar, meni', { showInWindowTitleBar: true });
    doc.setAuthor('Atrium Gastro Bar');
    doc.setLanguage(lang === 'en' ? 'en' : 'sr-ME');
    if (kind === 'press') {
      for (const p of doc.getPages()) {
        const { width, height } = p.getSize();
        p.setBleedBox(0, 0, width, height);
        p.setTrimBox(3 * MM, height - 300 * MM, 210 * MM, 297 * MM);
      }
    }
    await writeFile(`public/${file}`, await doc.save());
    console.log(`${file}: ${pages} strana, slobodno mm ${free.join(' ')}`);

    if (file === 'atrium-meni.pdf') await writeFile('public/atrium-meni-print.html', await standalone(page));
    await context.close();
  }));
} finally {
  await browser.close();
  server.kill();
}

/** One file with the fonts inside, to archive or open without the site. */
async function standalone(page) {
  const { html, faces } = await page.evaluate(async () => {
    const root = document.querySelector('.pm').cloneNode(true);
    root.querySelectorAll('[data-live]').forEach((el) => el.remove());
    root.querySelectorAll('.pm-bar a').forEach((a) => { a.href = `https://www.atriumgastrobar.me${a.getAttribute('href')}`; });
    const name = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).split(',')[0].trim().replace(/["']/g, '');
    const serif = name('--font-instrument');
    const faces = [];
    for (const sheet of document.styleSheets) {
      for (const rule of sheet.cssRules) {
        if (!(rule instanceof CSSFontFaceRule)) continue;
        const family = rule.style.getPropertyValue('font-family').replace(/["']/g, '');
        const range = rule.style.getPropertyValue('unicode-range');
        // The latin and latin-ext files only.
        if (family !== serif || !/U\+(0+-|0*100-)/i.test(range)) continue;
        const src = new URL(rule.style.getPropertyValue('src').match(/url\("?([^")]+)/)[1], sheet.href);
        const bytes = new Uint8Array(await (await fetch(src)).arrayBuffer());
        const data = btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join(''));
        faces.push(`@font-face{font-family:"Atrium Serif";font-style:${rule.style.fontStyle || 'normal'};font-weight:${rule.style.fontWeight || 400};unicode-range:${range};src:url(data:font/woff2;base64,${data}) format("woff2")}`);
      }
    }
    return { html: root.outerHTML, faces };
  });
  if (faces.length !== 4) throw new Error(`Fontovi za samostalni HTML: ${faces.length} umjesto 4`);
  const css = await readFile('app/meni-pdf/print.css', 'utf8');
  return `<!doctype html>
<html lang="sr-ME"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>Atrium Gastro Bar, meni</title>
<style>${sans}
${faces.join('\n')}
:root{--font-instrument:"Atrium Serif";--font-jakarta:"Atrium Sans"}
*{box-sizing:border-box}body{margin:0}abbr{white-space:nowrap}
${css}</style></head><body>
${html}
<script>document.querySelector('[data-print]').onclick=function(){print()}</script>
</body></html>
`;
}
