import { test, expect } from '@playwright/test'

test.describe('Registration form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/register')
  })

  test('renders the registration form', async ({ page }) => {
    await expect(page.getByLabel('Full Name')).toBeVisible()
    await expect(page.getByLabel('Email')).toBeVisible()
    await expect(page.getByLabel('Role')).toBeVisible()
    await expect(page.getByTestId('submit-button')).toBeVisible()
  })

  test('submits the form successfully', async ({ page }) => {
    await page.getByLabel('Full Name').fill('Jane Smith')
    await page.getByLabel('Email').fill('jane@example.com')
    await page.getByLabel('Role').selectOption('Developer')
    await page.getByTestId('submit-button').click()

    await expect(page.getByTestId('success-message')).toBeVisible()
    await expect(page.getByTestId('success-message')).toContainText('User registered successfully')
  })

  test('shows error when email is already in use', async ({ page }) => {
    await page.getByLabel('Full Name').fill('Jane Smith')
    await page.getByLabel('Email').fill('error@test.com')
    await page.getByLabel('Role').selectOption('Designer')
    await page.getByTestId('submit-button').click()

    await expect(page.getByText('Email already in use')).toBeVisible()
  })
})
