import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './test/e2e',
    use: {
        /* Base URL to use in actions like `await page.goto('/')`. */
        baseURL: "https://ehrenamt-justiz-dev-vanity.muenchen.de",
        channel: 'chrome', /* use existing chrome */
        testIdAttribute: 'data-test'
    }
});
