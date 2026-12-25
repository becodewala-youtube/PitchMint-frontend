import { describe, it, expect } from 'vitest';
import { store, rootReducer } from '@/app/store';

describe('Redux store configuration (src/app/store/index.ts)', () => {
  it('initializes store with all required slice reducers', () => {
    const state = store.getState();
    expect(state).toHaveProperty('auth');
    expect(state).toHaveProperty('idea');
    expect(state).toHaveProperty('history');
    expect(state).toHaveProperty('credits');
  });

  it('has valid default initial state for each slice', () => {
    const state = store.getState();
    expect(Array.isArray(state.idea.ideas)).toBe(true);
    expect(Array.isArray(state.history.history)).toBe(true);
    expect(typeof state.credits.plans).toBe('object');
  });

  it('resets idea, history, credits, and auth slices on auth/logout', () => {
    const initial = rootReducer(undefined, { type: '@@INIT' });
    const populated = {
      ...initial,
      auth: {
        ...initial.auth,
        token: 'jwt-123',
        isAuthenticated: true,
        error: 'stale error',
        user: { _id: 'u1', name: 'Alice', email: 'a@example.com', credits: 10, isPremium: true },
      },
      idea: {
        ...initial.idea,
        ideas: [{ _id: 'i1' } as any],
        currentIdea: { _id: 'i1' } as any,
      },
      history: {
        ...initial.history,
        history: [{ _id: 'h1' } as any],
      },
      credits: {
        ...initial.credits,
        fetchedOnce: true,
        plans: { starter: { name: 'Starter', credits: 10, price: 900 } } as any,
      },
    };

    const next = rootReducer(populated, { type: 'auth/logout' });
    expect(next.auth.token).toBeNull();
    expect(next.auth.user).toBeNull();
    expect(next.auth.isAuthenticated).toBe(false);
    expect(next.auth.error).toBeNull();
    expect(next.idea.ideas).toEqual([]);
    expect(next.idea.currentIdea).toBeNull();
    expect(next.history.history).toEqual([]);
    expect(next.credits.plans).toEqual({});
    expect(next.credits.fetchedOnce).toBe(false);
  });
});
