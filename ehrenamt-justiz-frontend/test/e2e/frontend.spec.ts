import { expect, test } from "@playwright/test";

import testData from "./config/testdata.json" with { type: "json" };

// start with:           npx playwright test --headed
// start in background:  npm run test:e2e
// start with loop:      for ($i=1; $i -le 100; $i++) {
//                          npm run test:e2e  >> out.txt
//                       }
// Configuration in playwright.config.ts
// Set citizen in ./config/testdata.json

// Test: Create a valid applicant using the Ehrju application
test("Create a valid applicant using the Ehrju application", async ({
  page,
}) => {
  console.debug("Start test");
  await page.goto("/");

  const loginExist = await page
    .locator('[id="username"]')
    .waitFor({ timeout: 4000 })
    .then(() => true)
    .catch(() => false);

  if (loginExist) {
    console.debug("Login");
    await page.fill('[id="username"]', testData.logon.username);
    await page.fill('[id="password"]', testData.logon.password);
    await page.click('[id="kc-login"]');
  }

  console.debug("List of citizen data");
  await page.goto("/bewerbungen/bewerbungenindex");
  await expect(page).toHaveURL(/bewerbungenindex/);
  await page.fill(
    '[data-test="bewerbungtable-suche-textfield"] div div div input',
    testData.bewerberdaten.nachname
  );
  let responsePromise = page.waitForResponse(
    "**/findPersonen*search=" +
      testData.bewerberdaten.nachname +
      "*status=BEWERBUNG"
  );
  await page.keyboard.press("Enter");
  await responsePromise;

  let row = page
    .locator("table tbody tr")
    .filter({ hasText: testData.bewerberdaten.nachname });
  if ((await row.count()) > 0) {
    await row.locator('input[type="checkbox"]').check();
    await page.click('[data-test="bewerbungtable-loeschen-button"]');
    responsePromise = page.waitForResponse("**/deletePersonen*");
    await page.click('[data-test="deletedialog-loeschen-button"]');
    await responsePromise;
    console.debug(testData.bewerberdaten.nachname + " deleted!");
  } else {
    console.debug(testData.bewerberdaten.nachname + " not found!");
  }

  console.debug("Create citizen data");
  await page.goto("/ewobuerger/ewobuergercreate");
  await expect(page).toHaveURL(/ewobuergercreate/);
  await expect(
    page.locator('[data-test="ewobuergerform-inewosuchen-button"]')
  ).toBeEnabled();
  await expect(async () => {
    console.debug("fill vorname");
    await page.fill(
      '[data-test="ewobuergerform-vorname-textfield"] div input',
      testData.bewerberdaten.vorname
    );
    await page.fill(
      '[data-test="ewobuergerform-familienname-textfield"] div input',
      testData.bewerberdaten.nachname
    );
    await page.fill(
      '[data-test="ewobuergerform-geburtsdatum-textfield"] div input',
      testData.bewerberdaten.geburtsdatum
    );
    // Sometimes value of 'vorname' is not filled
    await expect(
      page.getByTestId("ewobuergerform-vorname-textfield").locator("div input")
    ).toHaveValue(testData.bewerberdaten.vorname, { timeout: 500 });
  }).toPass({ timeout: 10_000 });
  responsePromise = page.waitForResponse("**/vorbereitenUndSpeichernPerson*");
  await page.click('[data-test="ewobuergerform-inewosuchen-button"]');
  await responsePromise;

  console.debug("Detail of citizen data");
  await expect(page).toHaveURL(/bewerbungedit/);
  await expect(
    page.locator('[data-test="bewerbungform-speichern-button"]')
  ).toBeEnabled();
  await page.fill(
    '[data-test="bewerbungform-derzeitigerberuf-textfeld"] div input',
    testData.bewerberdaten.beruf
  );
  await page.fill(
    '[data-test="bewerbungform-arbeitgeber-textfeld"] div input',
    testData.bewerberdaten.arbeitgeber
  );
  await page.fill(
    '[data-test="bewerbungform-ausgeuebteehrenaemter-textarea"] div textarea',
    testData.bewerberdaten.ausgeuebteehrenaemter
  );
  await page.fill(
    '[data-test="bewerbungform-mailadresse-textfeld"] div input',
    testData.bewerberdaten.mail
  );
  await page.fill(
    '[data-test="bewerbungform-telefonnummerprivat-textfeld"] div input',
    testData.bewerberdaten.telefonnummer
  );
  await page.fill(
    '[data-test="bewerbungform-telefonnummerdienstlich-textfeld"] div input',
    testData.bewerberdaten.telefonnummerdienstlich
  );
  await page.fill(
    '[data-test="bewerbungform-telefonnummermobil-textfeld"] div input',
    testData.bewerberdaten.telefonnummermobil
  );
  await page.setChecked(
    '[data-test="bewerbungform-warbereitsalsverwaltungsrichtertaetig-checkbox"] div input',
    testData.bewerberdaten.warbereitsalsverwaltungsrichtertaetig
  );
  await page.setChecked(
    '[data-test="bewerbungform-warbereitsinvorperiodealsverwaltungsrichtertaetig-checkbox"] div input',
    testData.bewerberdaten.warbereitsinvorperiodealsverwaltungsrichtertaetig
  );
  console.debug("Save citizen data");
  responsePromise = page.waitForResponse("**/updatePerson*");
  await page.click('[data-test="bewerbungform-speichern-button"]');
  await responsePromise;

  await expect(page).toHaveURL(/bewerbungenindex/);
  await page.fill(
    '[data-test="bewerbungtable-suche-textfield"] div div div input',
    testData.bewerberdaten.nachname
  );
  responsePromise = page.waitForResponse(
    "**/findPersonen*search=" +
      testData.bewerberdaten.nachname +
      "*status=BEWERBUNG"
  );
  await page.keyboard.press("Enter");
  await responsePromise;

  row = page
    .locator("table tbody tr")
    .filter({ hasText: testData.bewerberdaten.nachname });
  if ((await row.count()) > 0) {
    await row.locator('input[type="checkbox"]').check();
    responsePromise = page.waitForResponse("**/aufVorschlagslisteSetzen*");
    await page.click('[data-test="bewerbungtable-zurvorschlagsliste-button"]');
    await page.click('[data-test="yesnodialog-btn-yes"]');
    await responsePromise;
    console.debug(testData.bewerberdaten.nachname + " now on proposal list!");
  } else {
    console.debug(testData.bewerberdaten.nachname + " not found!");
  }

  responsePromise = page.waitForResponse("**/findPersonen*");
  await page.goto("/vorschlaege/vorschlaegeindex");
  await expect(page).toHaveURL(/vorschlaegeindex/);
  await responsePromise;
  await page.fill(
    '[data-test="vorschlaegetable-suche-textfield"] div div div input',
    testData.bewerberdaten.nachname
  );

  responsePromise = page.waitForResponse(
    "**/findPersonen*search=" +
      testData.bewerberdaten.nachname +
      "*status=VORSCHLAG"
  );
  await page.keyboard.press("Enter");
  await responsePromise;

  row = page
    .locator("table tbody tr")
    .filter({ hasText: testData.bewerberdaten.nachname });
  if ((await row.count()) > 0) {
    await row.locator('input[type="checkbox"]').check();
    responsePromise = page.waitForResponse("**/aufBewerberlisteSetzen*");
    await page.click(
      '[data-test="vorschlaegetable-aufbewerbungslistesetzen-button"]'
    );
    await page.click('[data-test="yesnodialog-btn-yes"]');
    await responsePromise;
    console.debug(testData.bewerberdaten.nachname + " now on applicant list!");
  } else {
    console.debug(testData.bewerberdaten.nachname + " not found!");
  }
  console.debug("End of test!");
});
