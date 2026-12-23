import { expect, test } from "@playwright/test";

import testData from "./config/testdata.json" with { type: "json" };

// start with:           npx playwright test --headed
// start in background:  npm run test:e2e
// Configuration in playwright.config.ts
// Set citizen in ./config/testdata.json

// Test: Create a valid applicant using the online form
test("Create an valid applicant using the online form", async ({ page }) => {
  console.debug("General information");
  await page.goto("/public/online/");
  await expect(page).toHaveURL("/public/online/");

  // general information
  await page.isVisible('[data-test="allgemeineinfo-weiter-button"]');
  await page.waitForTimeout(2000);
  await page.click('[data-test="allgemeineinfo-weiter-button"]');
  await expect(page).toHaveURL("/public/online/");

  // citizen data
  console.debug("Citizen data");
  await expect(
    page.locator('[data-test="bewerberdaten-weiter-button"]')
  ).toBeEnabled();
  await page.fill(
    '[data-test="bewerberdaten-vorname-mucinput"] div input',
    testData.bewerberdaten.vorname
  );
  await page.fill(
    '[data-test="bewerberdaten-nachname-mucinput"] div input',
    testData.bewerberdaten.nachname
  );
  await page.fill(
    '[data-test="bewerberdaten-geburtsdatum-mucinput"] div input',
    testData.bewerberdaten.geburtsdatum
  );
  await page.fill(
    '[data-test="bewerberdaten-beruf-mucinput"] div input',
    testData.bewerberdaten.beruf
  );
  await page.fill(
    '[data-test="bewerberdaten-telefonnummer-mucinput"] div input',
    testData.bewerberdaten.telefonnummer
  );
  await page.fill(
    '[data-test="bewerberdaten-mail-mucinput"] div input',
    testData.bewerberdaten.mail
  );
  await page.click('[data-test="bewerberdaten-weiter-button"]');
  await page.waitForTimeout(2000);
  await expect(page).toHaveURL("/public/online/");
  if (
    await page
      .getByText(/Bei der Übertragung der Bewerbung ist ein Fehler aufgetreten/)
      .isVisible()
  ) {
    console.debug("Citizen already exit: premature end of test");
    // already exit: end of test
    return;
  }

  // confirmation of loyalty to the Constitution
  console.debug("confirmation of loyalty to the Constitution");
  await expect(
    page.locator('[data-test="verfassungstreuebestaetigen-speichern-button"]')
  ).toBeEnabled();
  const [fileChooser] = await Promise.all([
    page.waitForEvent("filechooser"),
    page.click(".drop-zone"),
  ]);
  await fileChooser.setFiles(
    "./test/e2e/testdaten/BestaetigungVerfassungstreue.pdf"
  );
  await page.waitForTimeout(2000);
  await page.click(
    '[data-test="verfassungstreuebestaetigen-speichern-button"]'
  );
  await expect(page).toHaveURL("/public/online/");
  await expect(page.getByTitle("Erfolgreich übertragen")).toContainText(
    "wurde erfolgreich übertragen"
  );
  await page.waitForTimeout(2000);
  console.debug("End of test");
});

// Test: Create an invalid applicant using the online form
test("Create an invalid applicant using the online form", async ({ page }) => {
  console.debug("General information");
  await page.goto("/public/online/");
  await expect(page).toHaveURL("/public/online/");

  // general information
  await page.isVisible('[data-test="allgemeineinfo-weiter-button"]');
  await page.waitForTimeout(2000);
  await page.click('[data-test="allgemeineinfo-weiter-button"]');
  await expect(page).toHaveURL("/public/online/");

  // citizen data
  console.debug("Citizen data");
  await expect(
    page.locator('[data-test="bewerberdaten-weiter-button"]')
  ).toBeEnabled();
  await page.fill(
    '[data-test="bewerberdaten-vorname-mucinput"] div input',
    testData.bewerberdaten.vorname
  );
  await page.fill(
    '[data-test="bewerberdaten-nachname-mucinput"] div input',
    testData.bewerberdaten.nachname + "ungueltig"
  );
  await page.fill(
    '[data-test="bewerberdaten-geburtsdatum-mucinput"] div input',
    testData.bewerberdaten.geburtsdatum
  );
  await page.fill(
    '[data-test="bewerberdaten-beruf-mucinput"] div input',
    testData.bewerberdaten.beruf
  );
  await page.fill(
    '[data-test="bewerberdaten-telefonnummer-mucinput"] div input',
    testData.bewerberdaten.telefonnummer
  );
  await page.fill(
    '[data-test="bewerberdaten-mail-mucinput"] div input',
    testData.bewerberdaten.mail
  );
  await page.waitForTimeout(2000);
  await page.click('[data-test="bewerberdaten-weiter-button"]');
  await expect(page).toHaveURL("/public/online/");
  await page
    .getByText(/Bei der Übertragung der Bewerbung ist ein Fehler aufgetreten/)
    .isVisible();
  await page.waitForTimeout(2000);
  console.debug("End of test");
});

// Test: Clear citizen form
test("Clear citizen form", async ({ page }) => {
  console.debug("General information");
  await page.goto("/public/online/");
  await expect(page).toHaveURL("/public/online/");

  // general information
  await page.isVisible('[data-test="allgemeineinfo-weiter-button"]');
  await page.waitForTimeout(2000);
  await page.click('[data-test="allgemeineinfo-weiter-button"]');
  await expect(page).toHaveURL("/public/online/");

  // citizen data
  console.debug("Citizen data");
  await expect(
    page.locator('[data-test="bewerberdaten-leeren-button"]')
  ).toBeEnabled();
  await page.fill(
    '[data-test="bewerberdaten-vorname-mucinput"] div input',
    testData.bewerberdaten.vorname
  );
  await page.fill(
    '[data-test="bewerberdaten-nachname-mucinput"] div input',
    testData.bewerberdaten.nachname
  );
  await page.fill(
    '[data-test="bewerberdaten-geburtsdatum-mucinput"] div input',
    testData.bewerberdaten.geburtsdatum
  );
  await page.fill(
    '[data-test="bewerberdaten-beruf-mucinput"] div input',
    testData.bewerberdaten.beruf
  );
  await page.fill(
    '[data-test="bewerberdaten-telefonnummer-mucinput"] div input',
    testData.bewerberdaten.telefonnummer
  );
  await page.fill(
    '[data-test="bewerberdaten-mail-mucinput"] div input',
    testData.bewerberdaten.mail
  );

  console.debug("Input of citizen data ist not empty");
  await expect(
    page.getByTestId("bewerberdaten-vorname-mucinput").locator("div input")
  ).not.toBeEmpty();
  await expect(
    page.getByTestId("bewerberdaten-nachname-mucinput").locator("div input")
  ).not.toBeEmpty();
  await expect(
    page.getByTestId("bewerberdaten-geburtsdatum-mucinput").locator("div input")
  ).not.toBeEmpty();
  await expect(
    page.getByTestId("bewerberdaten-beruf-mucinput").locator("div input")
  ).not.toBeEmpty();
  await expect(
    page
      .getByTestId("bewerberdaten-telefonnummer-mucinput")
      .locator("div input")
  ).not.toBeEmpty();
  await expect(
    page.getByTestId("bewerberdaten-mail-mucinput").locator("div input")
  ).not.toBeEmpty();
  await page.waitForTimeout(2000);

  console.debug("Init Input of citizen data");
  await page.click('[data-test="bewerberdaten-leeren-button"]');
  await page.waitForTimeout(2000);
  await expect(page).toHaveURL("/public/online/");
  console.debug("Input of citizen data ist empty");
  await expect(
    page.getByTestId("bewerberdaten-vorname-mucinput").locator("div input")
  ).toBeEmpty();
  await expect(
    page.getByTestId("bewerberdaten-nachname-mucinput").locator("div input")
  ).toBeEmpty();
  await expect(
    page.getByTestId("bewerberdaten-geburtsdatum-mucinput").locator("div input")
  ).toBeEmpty();
  await expect(
    page.getByTestId("bewerberdaten-beruf-mucinput").locator("div input")
  ).toBeEmpty();
  await expect(
    page
      .getByTestId("bewerberdaten-telefonnummer-mucinput")
      .locator("div input")
  ).toBeEmpty();
  await expect(
    page.getByTestId("bewerberdaten-mail-mucinput").locator("div input")
  ).toBeEmpty();
  await page.waitForTimeout(2000);
  console.debug("End of test");
});
