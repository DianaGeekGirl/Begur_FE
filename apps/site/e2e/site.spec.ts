import { expect, test } from '@playwright/test'

test('home matches the draft manifesto and opens the land', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Where Coffee grows in the wild.' })).toBeVisible({ timeout: 12000 })
  await expect(page.getByRole('heading', { name: 'Manifesto' })).toBeVisible()
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'The Land' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'The Land' })).toBeVisible()
  await expect(page.getByText('A Region Like No Other')).toBeVisible()
})

test('yields menu opens roasted coffee, training, and lab services', async ({ page }) => {
  await page.goto('/yields')
  await expect(page.getByRole('heading', { level: 1, name: 'Yields' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Coming Soon....' })).toBeVisible()
  await page.getByRole('button', { name: 'Yields' }).click()
  await page.getByRole('menuitem', { name: 'Roasted Coffee' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Roasted Coffee' })).toBeVisible()
  await page.getByRole('button', { name: 'Yields' }).click()
  await page.getByRole('menuitem', { name: 'Training' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Training' })).toBeVisible()
  await page.getByRole('button', { name: 'Yields' }).click()
  await page.getByRole('menuitem', { name: 'Lab Services' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Lab services' })).toBeVisible()
})

test('contact form sends a sample request', async ({ page }) => {
  await page.goto('/contact')
  await expect(page.getByRole('heading', { level: 1, name: 'Partner With Us' })).toBeVisible()
  await page.getByLabel('Full Name').fill('Asha Kaverappa')
  await page.getByLabel('Mobile No.').fill('9876543210')
  await page.getByLabel('Email id').fill('asha@example.com')
  await page.getByLabel('Message').fill('Please send a Robusta sample.')
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByText('Thank you. We have your message and will reply from Begur.')).toBeVisible()
})

test('sustainability and footer links are reachable', async ({ page }) => {
  await page.goto('/sustainability')
  await expect(page.getByRole('heading', { name: 'Stewardship, Not Just Sustainability' })).toBeVisible()
  await page.getByRole('link', { name: 'Privacy' }).click()
  await expect(page.getByRole('heading', { name: 'Privacy' })).toBeVisible()
})
