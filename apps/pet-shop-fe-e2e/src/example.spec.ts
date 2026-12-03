import {
  expect,
  type PlaywrightTestArgs,
  type PlaywrightTestOptions,
  type PlaywrightWorkerArgs,
  type PlaywrightWorkerOptions,
  test,
} from '@playwright/test'

test('has `<app-pet-shop/>`', async ({
  page,
}: PlaywrightTestArgs & PlaywrightTestOptions & PlaywrightWorkerArgs & PlaywrightWorkerOptions): Promise<void> => {
  await page.goto('')

  // Expect `<app-pet-shop/>` is exists.
  expect(await page.locator('app-pet-shop').isEnabled()).toBeDefined()
})
