import { test, expect, type Page } from '@playwright/test'
import { login } from '../helpers/login'
import { seedTestUser, cleanupTestUser, testUser } from '../helpers/seedUser'

test.describe('Admin Panel', () => {
  let page: Page
  let userId: string | undefined

  test.beforeAll(async ({ browser, baseURL }) => {
    userId = await seedTestUser()
    page = await browser.newPage({ baseURL })
    await login({ page, serverURL: baseURL, user: testUser })
  })

  test.afterAll(async () => {
    try {
      await page?.context().close()
    } finally {
      if (userId) await cleanupTestUser(userId)
    }
  })

  test('admin entry opens the events workspace', async () => {
    await page.goto('/admin')
    await expect(page).toHaveURL(/\/admin\/collections\/events(?:\?|$)/)
    await expect(page.getByRole('link', { name: 'Blog posts', exact: true })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Media library', exact: true })).toBeVisible()
  })

  test('can navigate to event list', async () => {
    await page.goto('/admin/collections/events')
    await expect(page.getByRole('link', { name: 'Create new Event' })).toBeVisible()
  })

  test('can open the event editor', async () => {
    await page.goto('/admin/collections/events/create')
    await expect(page.getByLabel('Event name')).toBeVisible()
  })
})
