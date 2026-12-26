import { Page, expect } from '@playwright/test';

export async function createTestUserAndLogin(page: Page) {
  // Use a unique email for each test run to avoid conflicts
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 7);
  const testUser = {
    name: `E2E User ${timestamp}`,
    email: `e2e_${timestamp}_${random}@example.com`,
    password: 'Password123!',
  };

  // Navigate to signup
  await page.goto('/signup');

  await page.locator('input[name="name"]').fill(testUser.name);
  await page.locator('input[type="email"]').fill(testUser.email);

  const passwordInputs = page.locator('input[type="password"]');
  const count = await passwordInputs.count();
  expect(count).toBeGreaterThanOrEqual(2);
  for (let i = 0; i < count; i++) {
    await passwordInputs.nth(i).fill(testUser.password);
  }

  // Submit the form
  await page.click('button[type="submit"]');

  // We should be redirected to the verify-email page
  await page.waitForURL(/\/verify-email/);

  // Since email verification is bypassed in E2E backend mode, proceed to signin
  await page.goto('/signin');

  // Login with the new user
  await page.fill('input[type="email"]', testUser.email);
  await page.fill('input[type="password"]', testUser.password);
  await page.click('button[type="submit"]');

  // Verify successful login by checking for the dashboard URL
  await page.waitForURL('/dashboard');

  return testUser;
}

export async function login(page: Page, email: string, password: string = 'Password123!') {
  await page.goto('/signin');
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', password);
  await page.click('button[type="submit"]');
  await page.waitForURL('/dashboard');
}

export async function logout(page: Page, userName?: string) {
  const nav = page.locator('nav');
  if (userName) {
    const profileTrigger = nav.getByRole('button', { name: userName }).first();
    await profileTrigger.hover();
  }

  const logoutButton = nav.getByRole('button', { name: /log\s*out/i }).first();
  if (!(await logoutButton.isVisible()) && userName) {
    // Support click-toggled dropdowns as well as hover dropdowns
    await nav.getByRole('button', { name: userName }).first().click();
  }

  await logoutButton.waitFor({ state: 'visible' });
  await logoutButton.click();
  // Navbar.handleLogout navigates to '/'
  await page.waitForURL('/');
}
