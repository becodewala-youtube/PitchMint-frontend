import { test, expect } from '@playwright/test';
import { createTestUserAndLogin, logout } from '../helpers/auth';

test.describe('Authentication Flow', () => {
  test('User can sign up and login successfully', async ({ page }) => {
    await createTestUserAndLogin(page);

    await expect(page).toHaveURL('/dashboard');
    await expect(page.getByText(/welcome back/i).first()).toBeVisible();
  });

  test('User can logout successfully via UI', async ({ page }) => {
    const testUser = await createTestUserAndLogin(page);

    await logout(page, testUser.name);

    await expect(page).toHaveURL('/');
    const token = await page.evaluate(() => localStorage.getItem('token'));
    expect(token).toBeNull();

    // Protected route should redirect to signin after logout
    await page.goto('/dashboard');
    await expect(page).toHaveURL('/signin');
  });

  test('Unauthenticated user is redirected to signin', async ({ page }) => {
    await page.goto('/dashboard');

    await expect(page).toHaveURL('/signin');
  });

  test('Invalid credentials show error', async ({ page }) => {
    await page.goto('/signin');
    await page.fill('input[type="email"]', 'wrong@example.com');
    await page.fill('input[type="password"]', 'Invalid123!');
    await page.click('button[type="submit"]');

    await expect(page.getByText(/invalid/i).or(page.getByText(/incorrect/i))).toBeVisible();
    await expect(page).toHaveURL('/signin');
  });
});
