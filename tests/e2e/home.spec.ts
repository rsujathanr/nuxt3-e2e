import { test, expect } from '@playwright/test'

test.describe('Home page', () => {
  test('renders the home page', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { name: /welcome/i })).toBeVisible()
    await expect(page.getByRole('link', { name: /register/i })).toBeVisible()
  })
})
