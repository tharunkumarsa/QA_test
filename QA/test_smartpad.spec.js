// test_smartpad.spec.js
const { test, expect } = require('@playwright/test');

test.describe('SmartPad Customer Feedback App', () => {

  test('Check homepage loads correctly', async ({ page }) => {
    await page.goto('https://smartpad-customer-feedback.vercel.app');
    await expect(page).toHaveTitle(/Customer Feedback/i);
  });

  test('Submit feedback with valid details', async ({ page }) => {
    await page.goto('https://smartpad-customer-feedback.vercel.app');
    await page.waitForSelector('input'); // wait until input is available
    await page.locator('input').first().fill('Test User');
    await page.locator('textarea').first().fill('This is a test feedback');
    await page.locator('button').click();
    await expect(page.locator('text=Thank you for your feedback')).toBeVisible();
  });

  test('Submit feedback with empty fields should show error', async ({ page }) => {
    await page.goto('https://smartpad-customer-feedback.vercel.app');
    await page.waitForSelector('button'); // wait until button is available
    await page.locator('button').click();
    await expect(page.locator('text=Name is required')).toBeVisible();
    await expect(page.locator('text=Feedback is required')).toBeVisible();
  });

  test('Check feedback list is displayed after submission', async ({ page }) => {
    await page.goto('https://smartpad-customer-feedback.vercel.app');
    await page.waitForSelector('input');
    await page.locator('input').first().fill('QA Tester');
    await page.locator('textarea').first().fill('Feedback from QA');
    await page.locator('button').click();
    await expect(page.locator('li:has-text("QA Tester")')).toBeVisible();
  });

  test('Check UI elements presence', async ({ page }) => {
    await page.goto('https://smartpad-customer-feedback.vercel.app');
    await page.waitForSelector('input');
    await expect(page.locator('input').first()).toBeVisible();
    await expect(page.locator('textarea').first()).toBeVisible();
    await expect(page.locator('button')).toBeVisible();
  });

});
