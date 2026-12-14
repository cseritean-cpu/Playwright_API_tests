import { test, expect } from '@playwright/test';
import tags from '../test-data/tags.json'

test.beforeEach(async ({ page }) => {
  await page.route("*/**/api/tags", async route => {
    await route.fulfill({
      json: tags
    });
  });

  await page.route("h*/**/api/articles*", async route => {
    const response = await route.fetch()
    const responseJSON = await response.json()
    responseJSON.articles[0].title = "This is a MOCK title for article 1"
    responseJSON.articles[0].description = "This is a MOCK description for article 1"
    await route.fulfill({
      json: responseJSON
    });
  });
  // Go to the starting url before each test.
  await page.goto('https://conduit.bondaracademy.com/');
})

test('has title', async ({ page }) => {
  // Expect a title "to contain" a substring.
  await expect(page.locator('.navbar-brand')).toHaveText(/conduit/);
  await expect(page.locator('.sidebar .tag-pill')).toContainText(['Automation', 'Playwright']);

  await expect(page.locator('.preview-link h1').first()).toHaveText('This is a MOCK title for article 1');
  await expect(page.locator('.preview-link p').first()).toHaveText('This is a MOCK description for article 1');
});


