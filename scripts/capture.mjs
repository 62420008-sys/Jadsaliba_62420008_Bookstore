import { chromium } from 'playwright';
import { preview } from 'vite';
import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const server = await preview({ preview: { host: '127.0.0.1', port: 4179, strictPort: true } });
let browser;
const results = [];
try {
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  const base = 'http://127.0.0.1:4179/';
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await mkdir('screenshots', { recursive: true });
  const headings = { '/': 'Great stories. Legendary heroes.', '/books': 'Browse books.', '/books/1': 'Spider-Man: Blue', '/cart': 'Shopping cart.', '/about': 'Every book begins a new adventure.', '/contact': 'Contact us.' };
  async function go(path) { await page.goto(`${base}#${path}`, { waitUntil: 'domcontentloaded' }); await page.getByRole('heading', { level: 1, name: headings[path], exact: true }).waitFor(); }
  async function capture(name) {
    await page.locator('img').evaluateAll(imgs => imgs.forEach(i => i.loading = 'eager'));
    await page.evaluate(async () => {
      await Promise.race([Promise.all([...document.images].map(i => i.decode().catch(() => {}))), new Promise(r => setTimeout(r, 8000))]);
      await document.fonts.ready;
    });
    await page.screenshot({ path: `screenshots/${name}.png`, fullPage: true, animations: 'disabled' });
    const images = await page.locator('img').evaluateAll(imgs => imgs.map(i => ({ source: i.currentSrc, loaded: i.complete && i.naturalWidth > 1 })));
    results.push({ page: name, images });
  }
  await go('/'); await capture('home');
  await go('/books'); await page.getByText('12 books found').waitFor(); assert.equal(await page.locator('.book-card').count(), 6); await capture('books');
  await page.getByRole('button', { name: 'Next' }).click(); await page.getByText('Hellboy', { exact: false }).first().waitFor(); await capture('books-page-2');
  await page.getByRole('searchbox').fill('Spider-Man'); await page.getByText('1 book found').waitFor(); assert.equal(await page.locator('.book-card').count(), 1);
  await page.getByRole('searchbox').fill(''); await page.locator('select').selectOption('DC Comics'); await page.getByText('3 books found').waitFor();
  await go('/books/1'); await capture('details');
  for (let i = 0; i < 15; i++) await page.getByRole('button', { name: 'Add to cart +' }).click();
  assert(await page.getByRole('button', { name: 'Stock limit reached' }).isDisabled());
  await go('/cart'); assert(await page.getByRole('button', { name: 'Increase Spider-Man: Blue' }).isDisabled());
  await page.getByRole('button', { name: 'Decrease Spider-Man: Blue' }).click(); await page.reload();
  await page.locator('[aria-label="Quantity"]').waitFor(); assert.equal(await page.locator('[aria-label="Quantity"]').textContent(), '14');
  await capture('cart'); await page.getByRole('button', { name: 'Demo checkout' }).click(); await page.getByText('Demo order complete!').waitFor();
  await go('/about'); await capture('about');
  await go('/contact'); await capture('contact'); await page.getByRole('button', { name: 'Submit message' }).click(); await page.getByText('Please enter your name.').waitFor();
  await page.getByLabel('Name', { exact: true }).fill('Demo Reader'); await page.getByLabel('Email', { exact: true }).fill('reader@example.com'); await page.getByLabel('Message', { exact: true }).fill('This is a test message.'); await page.getByRole('button', { name: 'Submit message' }).click(); await page.getByText('Message validated successfully!', { exact: false }).waitFor();
  await page.setViewportSize({ width: 390, height: 844 }); await go('/books'); await capture('mobile');
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Mobile page overflows horizontally');
  assert.deepEqual(errors, []);
  console.log('Browser smoke tests passed. Check screenshots and image status in docs/browser-results.json.');
} finally {
  await writeFile('docs/browser-results.json', JSON.stringify(results, null, 2));
  await browser?.close();
  await new Promise(resolve => server.httpServer.close(resolve));
}
