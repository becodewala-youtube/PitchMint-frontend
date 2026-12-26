import { test, expect } from '@playwright/test';
import { createTestUserAndLogin } from '../helpers/auth';

test.describe('Pitch Deck Flow', () => {
  test('User can generate and view a pitch deck for an idea', async ({ page }) => {
    const ideaId = 'mock-e2e-idea-1';
    await createTestUserAndLogin(page);

    await page.route(`**/api/idea/${ideaId}`, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          _id: ideaId,
          ideaText: 'Mock E2E Startup Idea',
          marketDemandScore: 85,
          competitionScore: 75,
          monetizationFeasibilityScore: 88,
          overallScore: 83,
          createdAt: '2026-01-01T00:00:00.000Z',
          pitchDeckContent: null,
        }),
      });
    });

    await page.route(`**/api/pitchdeck/${ideaId}`, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          _id: ideaId,
          ideaText: 'Mock E2E Startup Idea',
          userCredits: 9,
          pitchDeckContent: {
            problem: 'Mock Problem Content',
            solution: 'Mock Solution Content',
          },
        }),
      });
    });

    await page.goto(`/pitch-deck/${ideaId}`);

    await expect(page).toHaveURL(`/pitch-deck/${ideaId}`);
    await expect(page.getByText(/Mock Problem Content/i).first()).toBeVisible({ timeout: 15000 });
  });
});
