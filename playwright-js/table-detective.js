/**
 * Table Detective (Medium) · Advanced › Tables
 *
 * 1. Paginate Table: page through the whole table and find the Designer with
 *    the highest score. Print their name and score, e.g. Top designer: Name (90).
 * 2. Leave the paginated table on the page that shows that person.
 * 3. Sort by Column: sort the table by Score, highest first.
 * 4. Filter Table Rows: filter the names by Shah.
 */
const { chromium } = require('playwright');
const { expect } = require('@playwright/test');

(async () => {
  // ---- TestDojo setup: connects to the browser the checks started. Don't change. ----
  const browser = await chromium.connectOverCDP(process.env.TESTDOJO_CDP || 'http://127.0.0.1:9222');
  const context = browser.contexts()[0];
  const page = context.pages()[0] || (await context.newPage());
  const baseUrl = process.env.TESTDOJO_URL || 'https://testdojo.dev';

  // ---- Your code ----
  await page.goto(`${baseUrl}/advanced/tables`);

  // TODO: find the top Designer, then sort and filter the other tables.

 const table1 = page.locator('#table-static');
const priya = table1.getByRole('row').filter({ hasText: 'Priya Shah' });
const score = priya.getByRole('cell').nth(2);

console.log(await score.innerText()); // 76 in your snapshot



const table2 =await page.locator('#table-sort');


const rows2 = table2.getByRole('row').filter({
  has: page.getByRole('cell'),
});
const rowCount2 = await rows2.count();

const scorebutton = await table2.getByRole('button',{name:'Score'});

let isDescending = false;

while (!isDescending) {
await scorebutton.click({clickCount:1});


let previousScore = Infinity;
isDescending = true;

for (let i = 0; i < rowCount2; i++) {
  const scoreCell = rows2.nth(i).getByRole('cell').nth(2);
  const currentScore = Number(await scoreCell.innerText());

    if (currentScore > previousScore) {
      isDescending = false;
      break;
    }

  previousScore = currentScore;
}
}


await page.getByPlaceholder('Search by name…').fill('Shah');

const filtertable = await page.getByRole('table').nth(2);

const rows3 = await filtertable.getByRole('row').filter({has: page.getByRole('cell')})
const rowCount3 = await rows3.count();

for (let i=0;i<rowCount3;i++)
{

const Name = rows3.nth(i).getByRole('cell').nth(0);

expect(Name).toContainText(/shah/i);

}


const table =await page.locator('#table-page');


const rows = table.getByRole('row').filter({
  has: page.getByRole('cell'),
});
const rowCount = await rows.count();

const nextButton = page.getByRole('button', { name: 'Next', exact: true });
const prevButton = page.getByRole('button', { name: 'Prev', exact: true });

let topScore = -Infinity;
let topName = '';
let topPage = 1;
let currentPage = 1;

while (true) {
  const rowCount = await rows.count();

  for (let i = 0; i < rowCount; i++) {
    const cells = rows.nth(i).getByRole('cell');
    const role = (await cells.nth(1).innerText()).trim();

    if (role !== 'Designer') continue;

    const score = Number(await cells.nth(2).innerText());

    if (score > topScore) {
      topScore = score;
      topName = (await cells.nth(0).innerText()).trim();
      topPage = currentPage;
    }
  }

  // Read every row on this page before deciding whether to move on.
  if (await nextButton.isDisabled()) break;

  await nextButton.click();
  currentPage++;
}

expect(topName, 'Expected to find a Designer').not.toBe('');
console.log(`Top designer: ${topName} (${topScore})`);

while (currentPage > topPage) {
  await prevButton.click();
  currentPage--;
}






 
  // Print with: console.log(text);

  // ---- Done. This only disconnects; the browser stays open for the checks. ----
  await browser.close();
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
