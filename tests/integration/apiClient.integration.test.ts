import { describe, it, expect, beforeEach } from 'vitest';
import { http, HttpResponse } from 'msw';
import api from '@/shared/lib/api';
import { server } from '../setup/msw/server';

describe('API client MSW integration', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('attaches Bearer token from localStorage to outgoing requests', async () => {
    localStorage.setItem('token', 'integration-test-jwt');
    let observedAuth: string | null = null;

    server.use(
      http.get('*/api/auth/user', ({ request }) => {
        observedAuth = request.headers.get('Authorization');
        return HttpResponse.json({ _id: 'user123', name: 'Test User' });
      })
    );

    const response = await api.get('/api/auth/user');
    expect(response.status).toBe(200);
    expect(observedAuth).toBe('Bearer integration-test-jwt');
  });

  it('supports default handlers across core domains without unhandled warnings', async () => {
    const [ideasRes, creditsRes, historyRes, investorsRes] = await Promise.all([
      api.get('/api/idea/saved'),
      api.get('/api/credits/balance'),
      api.get('/api/history'),
      api.get('/api/investors'),
    ]);

    expect(ideasRes.data).toEqual({ ideas: [] });
    expect(creditsRes.data).toEqual({ credits: 25 });
    expect(historyRes.data).toEqual([]);
    expect(investorsRes.data).toEqual({ investors: [] });
  });

  it('propagates 401 and 402 error responses cleanly', async () => {
    server.use(
      http.get('*/api/idea/saved', () =>
        HttpResponse.json({ message: 'Unauthorized' }, { status: 401 })
      ),
      http.post('*/api/pitchdeck/:id', () =>
        HttpResponse.json({ error: 'Insufficient credits' }, { status: 402 })
      )
    );

    await expect(api.get('/api/idea/saved')).rejects.toMatchObject({
      response: { status: 401 },
    });
    await expect(api.post('/api/pitchdeck/idea123', {})).rejects.toMatchObject({
      response: { status: 402 },
    });
  });
});
