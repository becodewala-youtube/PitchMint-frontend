import { http, HttpResponse } from 'msw';

/**
 * Default MSW request handlers matching the 42 unique API endpoints called by `src/`.
 * NOTE: Response shapes for newly added endpoints are inferred from frontend call sites;
 * they should be cross-checked once `PitchMint-Backend` schemas are accessible.
 */
const mockUser = {
  _id: 'user123',
  name: 'Test User',
  email: 'test@example.com',
  role: 'user',
  credits: 10,
  isPremium: false,
};

const mockIdea = (id = 'idea123', ideaText = 'Test Idea') => ({
  _id: id,
  ideaText,
  marketDemandScore: 85,
  competitionScore: 75,
  monetizationFeasibilityScore: 90,
  overallScore: 83,
  createdAt: '2026-01-01T00:00:00.000Z',
  analysis: {
    marketDemand: { score: 85, text: 'Good' },
    competition: { score: 75, text: 'Medium' },
    monetization: { score: 90, text: 'Excellent' },
    overall: { score: 83, text: 'Very Good' },
  },
});

export const handlers = [
  // Authentication (10 endpoints)
  http.post('*/api/auth/register', () => {
    return HttpResponse.json({
      success: true,
      message: 'Verification email sent',
    });
  }),
  http.post('*/api/auth/signin', () => {
    return HttpResponse.json({
      success: true,
      token: 'mock-jwt-token',
      user: mockUser,
    });
  }),
  http.post('*/api/auth/google', () => {
    return HttpResponse.json({
      success: true,
      token: 'mock-google-jwt-token',
      user: mockUser,
    });
  }),
  http.post('*/api/auth/verify-email', () => {
    return HttpResponse.json({
      success: true,
      token: 'mock-verified-jwt-token',
      user: mockUser,
    });
  }),
  http.post('*/api/auth/resend-verification', () => {
    return HttpResponse.json({
      success: true,
      message: 'Verification code resent',
    });
  }),
  http.post('*/api/auth/forgot-password', () => {
    return HttpResponse.json({
      success: true,
      message: 'Password reset instructions sent',
    });
  }),
  http.post('*/api/auth/reset-password', () => {
    return HttpResponse.json({
      success: true,
      message: 'Password reset successful',
    });
  }),
  http.get('*/api/auth/user', () => {
    return HttpResponse.json(mockUser);
  }),
  http.put('*/api/auth/user', async ({ request }) => {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    return HttpResponse.json({ ...mockUser, ...body });
  }),
  http.post('*/api/auth/upload-avatar', () => {
    return HttpResponse.json({
      success: true,
      profilePicture: 'https://example.com/avatar.png',
    });
  }),

  // Ideas (4 endpoints — keep /saved before /:id)
  http.post('*/api/idea/submit', async ({ request }) => {
    const data = (await request.json().catch(() => ({}))) as { ideaText?: string };
    return HttpResponse.json({
      ...mockIdea('idea123', data.ideaText || 'Test Idea'),
      userCredits: 9,
    });
  }),
  http.get('*/api/idea/saved', () => {
    return HttpResponse.json({ ideas: [] });
  }),
  http.get('*/api/idea/:id', ({ params }) => {
    return HttpResponse.json(mockIdea(String(params.id)));
  }),
  http.delete('*/api/idea/:id', () => {
    return HttpResponse.json({ success: true });
  }),

  // Pitch Deck & Collaborative Pitch Deck (6 endpoints)
  http.put('*/api/pitchdeck/collaborative/:id/slide', () => {
    return HttpResponse.json({ success: true });
  }),
  http.post('*/api/pitchdeck/collaborative/:id/comment', async ({ request }) => {
    const body = (await request.json().catch(() => ({}))) as { content?: string; slide?: number };
    return HttpResponse.json({
      _id: 'comment123',
      content: body.content || 'Mock comment',
      slide: body.slide ?? 0,
      user: mockUser,
      createdAt: '2026-01-01T00:00:00.000Z',
    });
  }),
  http.delete('*/api/pitchdeck/collaborative/:id/comment/:commentId', () => {
    return HttpResponse.json({ success: true });
  }),
  http.post('*/api/pitchdeck/talking-points/:id', () => {
    return HttpResponse.json({ talkingPoints: ['Key point 1', 'Key point 2'] });
  }),
  http.post('*/api/pitchdeck/voice-feedback/:id', () => {
    return HttpResponse.json({
      feedback: { clarity: 8, pacing: 8, notes: 'Clear delivery.' },
    });
  }),
  http.post('*/api/pitchdeck/:id', ({ params }) => {
    return HttpResponse.json({
      ...mockIdea(String(params.id)),
      pitchDeckContent: {
        problem: 'Test problem',
        solution: 'Test solution',
      },
      userCredits: 8,
    });
  }),

  // Lean Canvas (1 endpoint)
  http.post('*/api/canvas/:id', ({ params }) => {
    return HttpResponse.json({
      ...mockIdea(String(params.id)),
      canvasContent: {
        problem: 'Test problem',
        solution: 'Test solution',
      },
      userCredits: 8,
    });
  }),

  // Competitors (2 endpoints)
  http.post('*/api/competitors/analyze/:id', () => {
    return HttpResponse.json({
      competitors: [],
      swot: { strengths: [], weaknesses: [], opportunities: [], threats: [] },
    });
  }),
  http.post('*/api/competitors/analyze', () => {
    return HttpResponse.json({
      competitors: [],
      swot: { strengths: [], weaknesses: [], opportunities: [], threats: [] },
    });
  }),

  // Market Research (1 endpoint)
  http.post('*/api/market-research/analyze', () => {
    return HttpResponse.json({
      marketSize: { tam: 50, sam: 12, som: 0.65 },
      trends: [],
    });
  }),

  // Investors (2 endpoints)
  http.get('*/api/investors', () => {
    return HttpResponse.json({ investors: [] });
  }),
  http.post('*/api/investors/match', () => {
    return HttpResponse.json({ matches: [] });
  }),

  // Pitch Simulator (4 endpoints)
  http.post('*/api/pitch-simulator/simulate/:id', () => {
    return HttpResponse.json({
      questions: ['What is your unfair advantage?'],
    });
  }),
  http.post('*/api/pitch-simulator/simulate', () => {
    return HttpResponse.json({
      questions: ['What is your unfair advantage?'],
    });
  }),
  http.post('*/api/pitch-simulator/evaluate/:id', () => {
    return HttpResponse.json({
      score: 80,
      feedback: 'Strong concise answer.',
    });
  }),
  http.post('*/api/pitch-simulator/evaluate', () => {
    return HttpResponse.json({
      score: 80,
      feedback: 'Strong concise answer.',
    });
  }),

  // Credits & Payments (10 endpoints)
  http.get('*/api/credits/plans', () => {
    return HttpResponse.json({
      starter: {
        name: 'Starter Plan',
        description: 'Perfect for validating a single idea',
        credits: 10,
        price: 900, // INR in paise (₹9.00) or plan currency unit returned by backend
      },
      pro: {
        name: 'Pro Plan',
        description: 'Great for serial entrepreneurs',
        credits: 50,
        price: 3900,
      },
    });
  }),
  http.get('*/api/credits/balance', () => {
    return HttpResponse.json({ credits: 25 });
  }),
  http.get('*/api/credits/history', () => {
    return HttpResponse.json({ transactions: [] });
  }),
  http.post('*/api/credits/create-checkout-session', () => {
    return HttpResponse.json({ orderId: 'order_mock_credits', amount: 900, keyId: 'rzp_test_mock' });
  }),
  http.post('*/api/credits/verify-payment', () => {
    return HttpResponse.json({ success: true, credits: 35 });
  }),
  http.post('*/api/credits/simulate-payment-success', () => {
    return HttpResponse.json({ success: true, credits: 35 });
  }),
  http.post('*/api/payment/create-checkout-session', () => {
    return HttpResponse.json({ orderId: 'order_mock_premium', amount: 3900, keyId: 'rzp_test_mock' });
  }),
  http.post('*/api/payment/verify-premium', () => {
    return HttpResponse.json({ success: true, isPremium: true });
  }),
  http.get('*/api/payment/verify/:sessionId', ({ params }) => {
    return HttpResponse.json({
      success: true,
      sessionId: String(params.sessionId),
      credits: 35,
    });
  }),
  http.post('*/api/payment/simulate-premium-success', () => {
    return HttpResponse.json({ success: true, isPremium: true });
  }),

  // History (2 endpoints)
  http.get('*/api/history', () => {
    return HttpResponse.json([]);
  }),
  http.post('*/api/history', async ({ request }) => {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    return HttpResponse.json({ _id: 'history123', ...body });
  }),
];
