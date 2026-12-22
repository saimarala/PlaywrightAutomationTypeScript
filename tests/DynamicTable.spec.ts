import { test, expect, Locator } from "@playwright/test"

test("Verify chrome CPU load in dynamic table", async ({ page }) => {

    await page.goto("https://practice.expandtesting.com/dynamic-table")

    // //tbody[@id='rows']/tr/td[text()='Chrome']/following-sibling::td[contains(text(),'%')]

    const table: Locator = page.locator("table.table tbody");

    await expect(table).toBeVisible();
    // step 1 : for chrome process get value from cpu load
    const rows: Locator[] = await table.locator("tr").all();

    console.log("number of rows in a table :", rows.length);

    expect(rows).toHaveLength(4);
    let cpuLoad = '';

    for (const row of rows) {

        const processName = await row.locator("td").nth(0).innerText(); 

        if (processName === "Chrome") {
            // console.log("**********");
            
           console.log(await row.innerText());
              console.log(await row.nth(0).innerText());
            //       console.log("**********");
            
            // cpuLoad= await row.locator('td:has-text("%")').innerText();//css
         //   cpuLoad = await row.locator('td', { hasText: '%' }).innerText();//playwright

            await row.locator("td").filter({ hasText: '%' }).innerText().then((text) => {
                cpuLoad = text;
            });
            console.log("CPU Load of chrome: ", cpuLoad);
            break;

        }
    }

    //step 2

    let yellowBoxText: string = await page.locator("#chrome-cpu").innerText();

    console.log("yellow box text : ", yellowBoxText);

    if (yellowBoxText.includes(cpuLoad)) {
        console.log("CPU load of chrome is equal");
    } else {
        console.log("CPU load of chrome is not equal");
    }

    expect(yellowBoxText).toContain(cpuLoad)

    await page.waitForTimeout(2000);
})

test('test', async ({ page }) => {
       
   await page.goto("https://testautomationpractice.blogspot.com/")


// 1. Find the row for 'Chrome'
const chromeRow = page
  .locator('#taskTable')
  .getByRole('row')
  .filter({ hasText: 'Chrome' });

// 2. Get the cell containing '%' inside that row
const cpuCell = chromeRow.getByRole('cell').filter({ hasText: '%' });
const cpuValue = await cpuCell.innerText();
console.log(cpuValue)

console.log(await page.locator(".chrome-cpu").textContent())
await expect(page.locator(".chrome-cpu"),).toContainText(cpuValue.replace("%",""))
await expect(page.locator(".chrome-cpu")).toHaveText(cpuValue)
});


test('test2', async ({ page }) => {
       
   await page.goto("https://testautomationpractice.blogspot.com/")


// 1. Find the row for 'Chrome'
const chromeRow = page
  .locator('#taskTable')
  .getByRole('row')
  .filter({ hasText: 'Chrome' });

const headers=page.locator("thead th")
const headersText=await headers.allTextContents();
const cpu=headersText.findIndex(cpu=>cpu==="CPU (%)");
 //const cpuValue:string|null=(await chromeRow.getByRole("cell").nth(cpu).textContent())?.trim()??""
 const cpuValue = (await chromeRow.getByRole("cell").nth(cpu).innerText()).trim();

const cp=await chromeRow.getByRole("cell").nth(cpu).innerText()
console.log(await chromeRow.getByRole("cell").nth(cpu).textContent())
await expect(page.locator(".chrome-cpu"),).toContainText(cpuValue.replace("%",""))
await expect(page.locator(".chrome-cpu")).toHaveText(cpuValue)
await expect(page.locator(".chrome-cpu")).toHaveText(cp)
});



test('extract Chrome CPU value from Dynamic Web Table', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  // 1. Target the Dynamic Web Table (id="taskTable")
  const table = page.locator('#taskTable');

  // 2. Find the dynamic column index for "CPU (%)"
  const headers = await table.locator('thead th').allInnerTexts();
  const cpuColIndex = headers.findIndex((header) => header.trim().includes('CPU'));

  // 3. Locate the row where Name is "Chrome" and read the matching CPU cell
  const chromeRow = table.locator('tbody tr').filter({ hasText: 'Chrome' });
  const chromeCpu = (await chromeRow.locator('td').nth(cpuColIndex).innerText()).trim();

  console.log('Chrome CPU:', chromeCpu); // e.g., "0.2%"

  // 4. Optional: Verify against the summary label below the table
  const summaryText = await page.locator('text=CPU load of Chrome process:').innerText();
  expect(summaryText).toContain(chromeCpu);
});
